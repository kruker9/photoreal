import * as T from 'three';
import { Buoyancy } from './floats';
import { FramePacer } from './pacer';
import { triangles } from './geometry/triangles';
import { Controls, type Listeners } from './player/controls';
import { Body } from './player/body';
import { Tour, type TourStep } from './player/tour';
import { Player } from './player/player';
import { Flashlight, type Carrier } from './player/flashlight';
import type { Box, Level, Moment, TimeOfDay, Uniforms, V3 } from './level';
import { MaterialCompiler, usedScans } from './materials/compiler';
import { PreparedPrograms } from './materials/prepared';
import { Benchmark } from './benchmark';
import { desktop } from './desktop';
import { cardName, isModest } from './device';
import { Quality, type Smoothness } from './quality';
import { Celestial } from './render/celestial';
import { Stage, type Mover } from './render/stage';
import { common } from './render/glsl/library';
import { rayHooks } from './render/glsl/hooks';
import { smoothstep, applyHour } from './render/hour';
import { photographic } from './render/photographic';
import { develop } from './render/tones';
import { burn } from './render/flames';
import { type LampBody, SOFTNESS } from './render/lamps';
import { Shadows } from './render/shadows';
import { Character } from './render/character';
import { overscan, Pipeline, DEFAULT_SETTINGS, type Settings } from './render/pipeline';
import { jitter } from './render/jitter';
import { Motion } from './render/motion';
import { Reflections } from './render/reflections';
import { RTGI } from './render/rtgi';
import { Link } from './render/rtx/link';
import { RAY_LIGHT, Rays, rayUniforms } from './render/rtx/rays';
import { Shimmer } from './render/shimmer';
import { type Detail, type Noise, loadLayers, loadScans, createNoise } from './render/textures';
import { Sound } from './sound/sound';

/** What the engine hands to the game to build its level. */
export interface Toolkit {
  r: T.WebGLRenderer;
  noise: Noise;
  test: boolean;
  /** Address of an engine file: scans, character, landscape. */
  asset(name: string): string;
}
export interface Options {
  canvas: HTMLCanvasElement;
  /** Folder of the engine files, served by the Vite plugin. */
  assets?: string;
  /** Loading progress: what is being prepared, and how much is done, 0 to 1. */
  onProgress?(label: string, part: number): void;
  /** Play begins or stops. */
  onPlayingChange?(playing: boolean): void;
  /** A key pressed during play. F already toggles the flashlight. */
  onKey?(code: string): void;
  /** The graphics card gave up: driver restarted, memory exhausted. The image is frozen; dispose() and create again. */
  onLost?(): void;
  /** On a touch screen, the stick under the left thumb, to draw it: centre and offset in pixels; null once released. */
  onStick?: Listeners['onStick'];
  /** After every frame. */
  onFrame?(dt: number, pending: number): void;
  settings?: Partial<Settings>;
  /**
   * 'fixed' by default: the settings stay as given. 'auto': the engine lowers the resolution, then the costliest
   * passes, until the machine holds 60 images per second.
   */
  quality?: 'fixed' | 'auto';
  /** Reproducible images, with no loop and no sound: automated checks, even without a GPU. */
  test?: boolean;
  /** Indirect light: 'realtime', or 'flat' for a quick check. */
  lighting?: 'realtime' | 'flat';
  /** Rays per probe, 192 by default. */
  rays?: number;
  /**
   * 'auto' by default: in the desktop application, on a graphics card with ray tracing cores, the light is found for
   * each pixel. Everywhere else, and with 'off', the probes light the scene alone.
   */
  rtx?: 'auto' | 'off';
  /**
   * Scans to load. 'full' by default; 'light': 1024 pixels, a quarter of the download and of the video memory;
   * 'progressive': light at first, replaced during play by the full ones.
   */
  textures?: Detail;
  /** Side of the scans on the graphics card, in pixels. */
  scans?: number;
  /**
   * Address of the list written by tools/programs.js: the programs of this game, compiled while the level is still
   * being built. The first launch is shorter, on Windows above all.
   */
  programs?: string;
  /** Reports shader errors (slower to load). */
  checkShaders?: boolean;
  /** Measuring flags added to every material: HOLE (carved wall), ALB (colours without light). */
  flags?: Record<string, number>;
}

const f = (value: number) => ({ value }),
  v3 = (x = 0, y = 0, z = 0) => ({ value: new T.Vector3(x, y, z) }),
  v4 = (x = 0, y = 0, z = 0, w = 0) => ({ value: new T.Vector4(x, y, z, w) }),
  list = <A>(n: number, g: () => A) => ({ value: Array.from({ length: n }, g) });
/** Does CSS give the canvas its size? Otherwise its size in the page follows its number of pixels. */
const sizedByPage = (c: HTMLCanvasElement) => {
  const { width, height } = c,
    before = c.clientWidth;
  c.width = width + 64;
  const sized = c.clientWidth === before;
  c.width = width;
  c.height = height;
  return sized;
};
/** Passes of the indirect light before a photograph. */
const GATHERED = 32;
/** A light with nothing around it. */
const BARE: LampBody = {};
/** Resolves once the graphics card has done all it was asked. */
const drawn = (gl: WebGL2RenderingContext) =>
  new Promise<void>((ok) => {
    const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!,
      look = () => {
        if (gl.clientWaitSync(f, 0, 0) === gl.TIMEOUT_EXPIRED) return void setTimeout(look, 1);
        gl.deleteSync(f);
        ok();
      };
    gl.flush();
    setTimeout(look, 0);
  });
const nextTask = () => new Promise<void>((ok) => setTimeout(ok, 0));

export interface PhotoOptions {
  /** Renderings averaged: 64 by default. */
  images?: number;
  /**
   * Seconds given to the indirect light to settle when the hour has just changed. Without limit by default, up to a
   * minute; 3 or 4 suit a photograph taken by the player.
   */
  patience?: number;
}

/** A running level. Created by createEngine(). */
export class Engine<L extends Level = Level> {
  readonly settings: Settings;
  readonly camera = new T.PerspectiveCamera(62, 16 / 9, 0.05, 9000);
  readonly pacer: FramePacer;
  /** Quality adapted to the machine: see the `quality` option. */
  readonly quality: Quality;
  readonly controls: Controls;
  readonly sound: Sound;
  /** Name of the graphics card. */
  readonly gpuName: string;
  /** Speed of time: 0 stopped, 1 real, 60 one hour per minute; negative runs backwards. */
  timeScale = 0;
  /** Chosen resolution: 'screen', or a width in pixels (3840 for 4K). */
  resolution: 'screen' | number = 'screen';
  /** Outside view, to check the character. */
  freeView: { from: V3; to: V3 } | null = null;
  /** Light when the world changes: slices retraced per frame, then a stronger relight during n frames. */
  reaction = { slices: 5, factor: 2, blend: 0.8, images: 36 };
  /** Probes relit every frame, in slices. */
  slices = 10;
  private _hour: number;
  private time = 0;
  /** The hour, the height of the sun, and how dark it is. */
  clock!: TimeOfDay;
  /** Is the eye in a closed room? Followed slowly, like a pupil. */
  private dark = 0;
  /** Seconds left to forget the light of a flashlight: it counts as lit until then. */
  private afterglow = 0;
  /** Exposures in use, in stops, when the outdoors keeps its own: see `held` in Grading. */
  private stops = { room: 0, view: 0, indoors: 0 };
  /** Images left during which a new place imposes its exposure at once. */
  private cut = 8;
  private live = 120;
  private fresh = 0;
  /** Face of the ambient reflection to refresh, and seconds since the last refresh. */
  private face = -1;
  private age = 99;
  private ripple = 0;
  private leak = 0;
  /** Time of the last knock between two floating things. */
  private knocked = 0;
  /** Version of the moving parts to show, while everything is being prepared. */
  private rehearsed?: number;
  private retracePending = false;
  private benchmark: Benchmark | null = null;
  /** Path of the sun and the moon over this level. */
  readonly celestial: Celestial;
  readonly motion: Motion;
  /** What drifts on the water. */
  readonly floats: Buoyancy | null;
  private sized: boolean | null = null;
  private last = 0;
  /** The loop waits: a photograph is being taken. */
  private busy = false;
  private waiting = false;
  /** Is any part of the canvas on screen? */
  private seen = true;
  private closed = false;
  /** Measures under way: no limit on the number of images. */
  private measuring = 0;
  private watch: IntersectionObserver | null = null;
  private tour: Tour | null = null;
  /** Light found for each pixel by the ray tracing cores of the graphics card, when there are any. */
  rtx: Rays | null = null;
  /** @internal Loads the full scans during play, with progressive textures. */
  refine: (((alive: () => boolean) => Promise<void>) | undefined)[] = [];

  /** @internal Use createEngine(). */
  constructor(
    readonly o: Options,
    readonly r: T.WebGLRenderer,
    readonly level: L,
    readonly uniforms: Uniforms,
    private clouds: T.Vector3,
    readonly shadows: Shadows,
    readonly reflections: Reflections,
    /** Light sent back by the water, if the level has some. */
    readonly shimmer: Shimmer | null,
    /** Probes of the indirect light; null with flat lighting. */
    readonly probes: RTGI | null,
    readonly stage: Stage,
    readonly image: Pipeline,
    readonly player: Player,
    readonly flashlight: Flashlight,
    readonly character: Character | null,
  ) {
    this.settings = image.settings;
    o.canvas.addEventListener('webglcontextlost', () => {
      if (this.closed) return;
      this.r.setAnimationLoop(null);
      o.onLost?.();
    });
    this.camera.far = level.look?.viewDistance ?? 9000;
    this.celestial = new Celestial(level.sun);
    this.motion = new Motion(stage.movers.values());
    this.floats =
      level.floats && level.water
        ? new Buoyancy(
            level.floats,
            level.water.y,
            (x, z, force) => this.addRipple(x, z, force),
            (x, z, speed) => this.knock(x, z, speed),
          )
        : null;
    this._hour = level.hour;
    this.pacer = new FramePacer(r);
    this.sound = new Sound(typeof level.ambience === 'function' ? {} : level.ambience);
    this.sound.drop = level.leaks?.length ? () => this.drip() : null;
    this.controls = new Controls(o.canvas, player, {
      onPlayingChange: (b) => {
        if (b) this.sound.start();
        else this.tour?.stop();
        o.onPlayingChange?.(b);
      },
      onKey: (c) => {
        if (c === 'KeyF') {
          flashlight.lit = !flashlight.lit;
          this.sound.click();
        }
        o.onKey?.(c);
      },
      onStick: o.onStick,
    });
    player.onStep = (e) => {
      const s = level.footstep?.(e.x, e.z, e.y) ?? 'gravel';
      this.sound.step(s, e.run, e.land);
      if (s === 'water' || s === 'puddle') this.addRipple(e.x, e.z, s === 'water' ? 1 : 0.55);
    };
    this.gpuName = cardName(r.getContext());
    this.quality = new Quality(this.settings, this.pacer);
    this.quality.relief = () => !!this.rtx && !this.rtx.failed && (this.rtx.stop('too heavy for this machine'), true);
    if (o.quality === 'auto') {
      this.quality.auto = true;
      if (isModest(this.gpuName)) this.quality.step = 3;
    }
    this.updateSky();
    this.float(0);
    if (level.lamps) {
      level.lamps.forEach(({ body }, i) => body && shadows.lamps.shape(i, body));
      burn(level.lamps, uniforms, 0, this.clock, stage.movers);
    }
  }

  // ---------------- current light ----------------
  /** Time of day, 0 to 24. Writing it updates all the light at once. */
  get hour() {
    return this._hour;
  }
  set hour(h: number) {
    if (h === this._hour) return;
    this._hour = h;
    this.updateSky();
    this.relight();
    this.cutCamera();
  }
  private updateSky() {
    const { level } = this,
      { time, light } = applyHour(
        this.uniforms,
        this.celestial,
        this._hour,
        level.look?.mist,
        (t) => level.daylight?.(t) ?? {},
        this.clouds,
      ),
      { uShafts, uShaftTint } = this.image.m.vol.uniforms,
      [day, dusk] = [
        [0.66, 0.9, 2, 0.14],
        [0.55, 2, 0.12, 0.015],
      ];
    uShafts.value.fromArray(light.shafts ?? day.map((v, i) => v + (dusk[i] - v) * time.night));
    uShaftTint.value = light.shaftTint ?? 1;
    this.image.dust = light.dust ?? 1 - 0.5 * time.night;
    this.lookFar();
    this.clock = time;
    this.sound.night = time.night;
    this.live = 120;
  }
  /** What hides the low sun beyond the lake, in its direction. */
  private lookFar() {
    const { skyline } = this.level.water ?? {},
      { x, y } = this.uniforms.uGlowDir.value,
      // in steps of two degrees: the level may walk its whole valley to answer
      step = Math.round(Math.atan2(y, x) * 28.65);
    if (!skyline || step === this.farStep) return;
    this.farStep = step;
    const [slope, bank] = skyline.towards(Math.cos(step / 28.65), Math.sin(step / 28.65));
    this.uniforms.uSkyline.value.set(slope, bank, ...skyline.from);
  }
  private farStep = NaN;
  /** Full indirect light, every bounce included. */
  relight() {
    if (!this.probes) return;
    this.shadows.sun(this.stage);
    this.shimmer?.update();
    this.act(0);
    this.shadows.lamps.update(this.stage, true);
    this.probes.full(5);
    this.rtx?.reset();
  }
  private acting = false;
  /** Lets the level place its lamps and its moving parts. It may change the hour from there: it is not called twice. */
  private act(dt: number) {
    if (this.acting) return;
    this.acting = true;
    if (this.level.lamps) burn(this.level.lamps, this.uniforms, this.time, this.clock, this.movers);
    // after a cut, the level reads the exposure of this image, not of the last one
    if (this.image.reset) this.tone(dt);
    this.level.onFrame?.(dt, this);
    this.acting = false;
  }
  /** Camera cut: the image is not blended with the previous one. */
  cutCamera() {
    this.image.reset = 2;
    this.age = 99;
  }
  /** A light or a part has changed: the indirect light catches up as fast as it can. */
  refresh(reflections = true) {
    this.live = 120;
    this.fresh = this.reaction.images;
    if (reflections) this.age = 99;
  }
  /** The world has changed: traces the rays again. carve: emptied boxes; addBoxes: solid boxes, with their colour. */
  editWorld(carve: Box[], addBoxes: (Box & { col?: number[] })[] = this.pieces()) {
    const s = this.probes;
    this.shadows.invalidate();
    if (!s) return;
    s.cut = carve as any;
    s.add = addBoxes as any;
    s.retrace();
  }
  private pieces() {
    return [...this.stage.movers.values()].flatMap((m) => m.box ?? []);
  }
  /** Called when a moving part moves. */
  moverChanged(m: Mover) {
    if (m.piece.shadow !== false) this.shadows.invalidate(m.center);
    if (m.piece.box) {
      this.player.mob = this.pieces();
      this.retracePending = true;
    }
    if (m.piece.light !== false) this.refresh(false);
  }
  get movers() {
    return this.stage.movers;
  }
  /**
   * Point light (fire, lantern, bulb), 8 at most. Range in metres; negative: a fill light, with no halo, no body
   * shadow and no glint on the water. Zero colour: off. The level casts shadows from it; body: the lantern or the stove
   * around it; a number is its clearance.
   */
  setLight(i: number, p: V3, color: V3, range: number, body: LampBody | number = BARE) {
    this.shadows.lamps.shape(i, typeof body === 'number' ? { clearance: body } : body);
    this.uniforms.uPtP.value[i].set(...p, range);
    this.uniforms.uPtC.value[i].set(...color);
  }
  /** A menu is open: nobody plays, nothing is being measured. */
  private get idle() {
    return !this.controls.playing && !this.benchmark && !this.measuring;
  }
  /** The taller the image, the farther objects keep their full version. In play, beyond a point, nobody sees it. */
  private sharpness(height: number) {
    return Math.min(this.busy ? 9 : 1.35, Math.max(1, height / 1250));
  }
  /** A ring on the water. */
  addRipple(x: number, z: number, force = 1) {
    this.uniforms.uRip.value[this.ripple++ % 8].set(x, z, this.time, force);
  }
  /** Two floating things touch. */
  private knock(x: number, z: number, speed: number) {
    if (this.time - this.knocked < 0.12) return;
    this.knocked = this.time;
    this.sound.play('knock', [x, this.level.water!.y, z], Math.min(1, speed * 3));
  }
  private float(dt: number) {
    const { floats, player: p, level } = this;
    if (!floats) return;
    const { x, y, z } = p.pos;
    floats.update(Math.min(dt, 0.1), this.time, {
      x,
      z,
      vx: p.vel.x,
      vz: p.vel.z,
      inWater: (level.wadeDepth?.(x, z, y) ?? 0) > 0.02,
    });
    for (const b of floats.bodies) this.movers.get(b.part)?.place(b.matrix);
  }
  /** A drop falls: the ring and the sound in the same place. */
  private drip(): [number, number] {
    const l = this.level.leaks!,
      [x, z] = l[Math.random() < 0.5 ? 0 : this.leak++ % l.length],
      p: V3 = [x, this.level.water?.y ?? 0, z],
      d = this.camera.position.distanceTo(new T.Vector3(...p));
    this.addRipple(x + (Math.random() - 0.5) * 0.05, z, 0.5);
    return [this.sound.hear(p)[0], 1.5 / (1 + d / 9)];
  }

  // ---------------- one frame ----------------
  private indirect() {
    const s = this.probes;
    if (!s || this.rehearsed !== undefined) return;
    const flashlight = this.flashlight.k > 0.01,
      flowing = this.timeScale !== 0,
      slices = Math.max(1, Math.round(this.slices * this.quality.light)),
      { reaction: q } = this;
    if (this.retracePending && s.trace(0) >= 1) {
      this.retracePending = false;
      s.add = this.pieces() as any;
      s.retrace();
    }
    if (s.trace(q.slices) < 1) {
      this.live = 120;
      this.fresh = q.images;
    } else if (this.fresh > 0) this.fresh--;
    if (flashlight) this.live = Math.max(this.live, 40);
    if (this.live === 120 || (flashlight && s.calm > 0)) s.live();
    if (this.live-- <= 0) {
      // even a narrow pass of rays holds the graphics card for a millisecond: in play, most images go without
      const pace = this.idle ? 1 : this.pacer.cost < 5.4 ? 2 : s.calm < 8 ? 3 : 6;
      if (this.image.frame % pace === 0) s.settle();
    } else if (this.fresh > 0) s.update(slices * q.factor, q.blend);
    else if (flashlight && this.live < 40) s.update(6, 0.5, this.uniforms.uBouncePos.value.z);
    else if (flowing && !flashlight) s.update(4, 0.35);
    else s.update(slices, 0.5);
  }
  /** Ambient reflection: refreshed whenever the light changes, one face per frame. */
  private ambience(dt: number) {
    const { reflections, stage, image } = this,
      flowing = this.timeScale !== 0 && image.frame > 4;
    this.age += dt;
    if (this.face < 0 && this.age > (flowing ? 1.5 : 90)) {
      this.age = 0;
      if (!flowing && (image.reset || image.frame < 9)) {
        reflections.ambience(stage);
        return;
      }
      this.face = 0;
      if (!flowing) return;
    }
    if (this.face < 0) return;
    reflections.ambience(stage, this.face);
    if (++this.face > 5) this.face = -1;
  }
  /** Share of the outdoors in what the eye sees. */
  private outside(eye: T.Vector3) {
    const { level } = this;
    if (level.outside) return level.outside(eye);
    let depth = 0;
    for (const { min, max } of level.rooms ?? []) {
      // four metres past the threshold of a hall, a step into a small room
      const reach = Math.min(4, 0.2 * Math.min(max[0] - min[0], max[2] - min[2]));
      depth = Math.max(depth, Math.min(eye.x - min[0], max[0] - eye.x, eye.z - min[2], max[2] - eye.z) / reach);
    }
    return 1 - smoothstep(0, 1, depth);
  }

  /** Exposure and mood of the image, from the hour, the place and the flashlight. */
  private tone(dt: number) {
    const { level, uniforms: G, image, flashlight, clock } = this,
      { look } = level,
      eye = this.camera.position,
      outside = this.outside(eye),
      seen = look?.outdoorExposure ?? 0.14,
      still = image.reset > 0 ? 1 : 1 - Math.exp(-dt * 3.5);
    this.dark += ((level.dark?.(eye) ?? 0) - this.dark) * still;
    const t: Moment = { ...clock, sun: G.uSunDir.value, eye, outside, flashlight: flashlight.k, dark: this.dark },
      g = (level.grading ?? photographic)(t);
    const { uHeld } = image.tones;
    if (g.held !== undefined) {
      // everything follows the same exposure, or the outdoors would flare up while the eye gets used to it
      this.cut = image.reset > 0 ? 8 : this.cut - 1;
      const { stops } = this,
        own = Math.log2(g.exposure * (1 - clock.night) + clock.night),
        [room, view] = image.asked ?? [g.held, g.held],
        // the first images after a cut tell which exposure the place asks for: it is taken at once
        k = (rate: number) => (this.cut > 0 ? 1 : 1 - Math.exp(-dt * rate)),
        used = k(room < stops.room ? 2.6 : 1.1);
      stops.room += (room - stops.room) * used;
      stops.view += (view - stops.view) * k(1.6);
      stops.indoors += (Math.log2(g.indoors ?? 1) - stops.indoors) * used;
      // from a dark room, the day outside dazzles a little
      const dazzle = Math.min(0.12, Math.max(0, stops.room - stops.view) * 0.08) * (1 - outside) * (1 - clock.night);
      G.uOutdoorExposure.value = Math.min(4, 2 ** (stops.view + dazzle - stops.room));
      G.uIndoorExposure.value = 2 ** stops.indoors;
      uHeld.value.set(g.held - own, outside, stops.room - own, 1);
    } else {
      uHeld.value.w = 0;
      G.uOutdoorExposure.value = g.outdoors ?? seen + (1 - seen) * Math.max(outside, clock.night);
      G.uIndoorExposure.value = g.indoors ?? 1;
    }
    this.reflections.outdoors = g.reflected ?? 1;
    develop(image, G, look, g, t);
  }

  /** Renders a w × h image to the screen, or to `output`. */
  render(dt: number, w: number, h: number, output: T.WebGLRenderTarget | null = null) {
    const { uniforms: G, image, camera: cam, settings: S, r, stage, player, flashlight, character, o } = this,
      body = character?.body;
    this.time += dt;
    G.uTime.value = this.time;
    G.uFrame.value = image.frame % 1024;
    image.resize(w, h);
    G.uRes.value.set(image.w, image.h);
    G.uFiner.value = -0.75 + Math.min(0, Math.log2(image.scale));
    if (this.timeScale) {
      this._hour = (this._hour + (dt * this.timeScale) / 3600 + 24) % 24;
      if (image.frame % 6 === 0) this.updateSky();
    }
    this.shadows.sun(stage);
    this.shimmer?.update();

    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    const [ox, oy] = overscan(w / h, S.lens),
      e = cam.projectionMatrix.elements;
    e[0] /= ox;
    e[5] /= oy;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld(true);
    const jittered = jitter(cam.projectionMatrix.clone(), image.frame, image.w, image.h);

    this.float(dt);
    this.act(dt);
    // what is drawn, and how finely, follows the eye that sees the image
    if (this.freeView) stage.eye.set(...this.freeView.from);
    else stage.eye.copy(cam.position);
    for (const m of this.movers.values()) m.adapt(stage.eye, this.sharpness(h), this.rehearsed);
    body?.update(dt, player, cam, flashlight.lit, image.reset > 0 || !!o.test);
    if (this.freeView) {
      cam.position.set(...this.freeView.from);
      cam.lookAt(...this.freeView.to);
      cam.updateMatrixWorld(true);
    }
    flashlight.image(dt, body ?? this.cameraCarrier(), this.shadows, stage, this.outside(cam.position));
    this.tone(dt);
    this.shadows.lamps.update(stage, image.reset > 0);
    this.indirect();
    // the faster the light changes, the less the past is worth
    const fast = Math.abs(this.timeScale) > 240;
    this.afterglow = flashlight.k > 0.01 ? 0.4 : this.afterglow - dt;
    image.beam = this.afterglow > 0;
    const keep = this.fresh ? 0.15 : image.beam ? 0.3 : fast ? 0.4 : 1;
    if (this.busy) this.rtx?.update(cam, image.w, image.h, keep);
    else this.rtx?.ask(cam, image.w, image.h, keep);
    this.ambience(dt);
    if (character) {
      G.uCapN.value = player.caps(G.uCaps.value);
      this.shadows.body(stage, player.pos, character.light);
    }
    const light = character?.light ?? (() => false);
    if (S.reflections) this.reflections.render(stage, cam, image.refl, image.frame < 3 || !!o.test, light);

    const right = cam.projectionMatrix.clone();
    cam.projectionMatrix.copy(jittered);
    cam.projectionMatrixInverse.copy(jittered).invert();
    const halfAngle = Math.atan(Math.hypot(1 / jittered.elements[0], 1 / jittered.elements[5]));
    stage.crowd.update(cam, halfAngle, this.sharpness(h), image.frame < 3);
    character?.aimAt(cam);
    const visible = (d: (typeof stage.draws)[number]) =>
      d.body ? character!.visible(d, !!this.freeView) : !d.role && !d.idle?.();
    r.setRenderTarget(image.main);
    r.clear();
    stage.batching.close = true;
    stage.depth(true);
    stage.show((d) => !!d.d && visible(d), false, false);
    r.render(stage.scene, cam);
    stage.depth(false);
    stage.show(visible, true, true);
    stage.paint(r, cam);
    stage.batching.close = false;
    r.setRenderTarget(image.vel);
    r.setClearColor(0, 0);
    r.clear();
    const now = new T.Matrix4().multiplyMatrices(right, cam.matrixWorldInverse),
      before = image.reset ? now : image.pvp;
    character?.velocities(r, cam, image.depth, before, now);
    this.motion.render(r, cam, image.depth, before, now, image.reset > 0);
    cam.projectionMatrix.copy(right);
    cam.projectionMatrixInverse.copy(right).invert();
    image.post(cam, jittered, dt, w, h, output);
  }
  /** Without a character, the flashlight is held just right of the eye. */
  private cameraCarrier(): Carrier {
    const { camera: c } = this;
    return {
      lampPos: new T.Vector3(0.18, -0.2, -0.1).applyMatrix4(c.matrixWorld),
      lampDir: new T.Vector3(-this.player.hand.x, this.player.hand.y, -1).normalize().transformDirection(c.matrixWorld),
      up: true,
    };
  }

  // ---------------- loop ----------------
  /** Image size: that of the canvas in the page, or of the window when CSS does not size the canvas. */
  size(): [number, number] {
    const { clientWidth: cw, clientHeight: ch } = this.o.canvas,
      [W, H] = cw && ch && (this.sized ??= sizedByPage(this.o.canvas)) ? [cw, ch] : [innerWidth, innerHeight],
      d = this.o.test ? 1 : this.resolution === 'screen' ? Math.min(devicePixelRatio, 2) : this.resolution / W,
      w = Math.round(W * d),
      h = Math.round(H * d);
    this.r.setPixelRatio(1);
    this.r.setSize(w, h, false);
    return [w, h];
  }
  /**
   * Traces the light as soon as its own programs are ready (`light`), and lets it settle until the rest is there
   * (`rest`). Then renders a few complete images with the flashlight on, for the first ones of the game to be smooth.
   */
  async prepare(
    progress: (label: string, part: number) => Promise<void>,
    light: Promise<unknown>,
    rest: Promise<unknown>,
  ) {
    const { probes, camera, player, flashlight } = this;
    this.act(0); // the level puts its moving parts in their place
    const pieces = this.pieces();
    let waiting = true;
    const arrived = () => (waiting = false);
    rest.then(arrived, arrived);
    if (pieces.length) {
      player.mob = pieces;
      this.editWorld([]);
    }
    this.retracePending = false;
    await Promise.race([light, rest]);
    while (probes && probes.trace(5) < 1) await nextTask();
    player.update(0.001, camera);
    player.setLook(player.yaw, player.pitch);
    this.relight();
    if (this.o.test) return void (await rest);
    while (probes && waiting && probes.calm < GATHERED) {
      probes.settle(16);
      await drawn(this.r.getContext() as WebGL2RenderingContext);
    }
    await rest;
    flashlight.force(true);
    const [w, h] = this.size();
    for (let i = 0; i < 4; i++) {
      this.rehearsed = i % 3;
      this.render(1 / 60, w, h);
      await progress('lighting', 0.85 + i * 0.02);
    }
    await this.preview(() => {
      this.render(1 / 60, w, h);
      return progress('lighting', 0.93);
    });
    this.rehearsed = undefined;
    flashlight.force(false);
    // the light found during the wait is kept
    this.live = this.fresh = 0;
    this.cutCamera();
  }
  /** Draws once what the level wants ready before the player moves, then puts everything back. */
  private async preview(draw: () => Promise<void>) {
    const { level, player, camera } = this,
      { yaw, pitch } = player,
      start = { position: player.pos.toArray(), yaw, pitch },
      parts = JSON.stringify(this.pieces()),
      stops = () =>
        (level.tour ?? []).flatMap(({ from, to, yaw, pitch }) => [
          { position: from, yaw: yaw[0], pitch },
          { position: to, yaw: yaw[1], pitch },
        ]);
    for (const view of level.preview?.(this) ?? stops()) {
      player.place(view);
      player.update(0.0005, camera);
      await draw();
    }
    player.place(start);
    player.update(0.0005, camera);
    // a door opened then closed again has changed nothing for the light
    if (JSON.stringify(this.pieces()) === parts) this.retracePending = false;
  }
  /** Time stopped: the indirect light gathers until its noise can no longer be seen, or patience runs out. */
  private async gather(patience: number) {
    const s = this.probes;
    if (!s) return;
    if (this.retracePending) this.editWorld(s.cut as any);
    this.retracePending = false;
    if (this.live > 0) {
      while (s.trace(8) < 1) await nextTask();
      this.relight();
      await drawn(this.r.getContext() as WebGL2RenderingContext);
    }
    this.live = this.fresh = 0;
    for (const end = performance.now() + patience * 1000; s.calm < GATHERED && performance.now() < end;) {
      s.settle(16);
      if (patience < Infinity) await drawn(this.r.getContext() as WebGL2RenderingContext);
      else await nextTask();
    }
  }
  /**
   * A photograph of the current view, w × h pixels, free of noise: several renderings are averaged with time stopped,
   * at full quality whatever the quality in play. The loop waits meanwhile.
   */
  async photograph(w: number, h: number, options: PhotoOptions | number = {}): Promise<Blob> {
    const { images = 64, patience = Infinity } = typeof options === 'number' ? { images: options } : options,
      { r, image, timeScale, settings, quality } = this,
      canvas = r.domElement,
      before = { ...settings },
      { auto } = quality;
    this.busy = true;
    this.timeScale = 0;
    quality.auto = false;
    Object.assign(settings, { scale: 1, occlusion: true, air: true, reflections: true });
    try {
      r.setPixelRatio(1);
      r.setSize(w, h, false);
      await this.gather(patience);
      this.cutCamera();
      // the first images settle the exposure and the reflections. Each one is waited for: sent all at once, they would
      // freeze the page until the last
      for (let i = -8; i < images - 1; i++) {
        if (!i) image.still = 1;
        this.render(1e-5, w, h);
        await drawn(r.getContext() as WebGL2RenderingContext);
        await this.rtx?.latest;
      }
      this.render(1e-5, w, h);
      return await new Promise((ok, ko) =>
        canvas.toBlob((b) => (b ? ok(b) : ko(new Error('the canvas could not be read'))), 'image/png'),
      );
    } finally {
      image.still = 0;
      Object.assign(settings, before);
      quality.auto = auto;
      this.size();
      this.busy = false;
      this.timeScale = timeScale;
    }
  }
  /** The loop stops: nothing moves, nothing is drawn, and the sound falls silent. */
  get paused() {
    return this.waiting;
  }
  set paused(b: boolean) {
    this.waiting = b;
    this.hush();
  }
  /** Off screen, the engine rests too. */
  private get resting() {
    return this.waiting || !this.seen;
  }
  private hush() {
    if (this.resting) this.sound.ctx?.suspend();
    else this.sound.ctx?.resume();
  }
  /** Ends the engine and gives back all the video memory. The canvas cannot be used again: remove it from the page. */
  dispose() {
    if (this.closed) return;
    this.closed = true;
    this.watch?.disconnect();
    this.r.setAnimationLoop(null);
    this.controls.dispose();
    this.rtx?.dispose();
    this.sound.ctx?.close();
    this.r.dispose();
    this.r.forceContextLoss();
  }
  /** Starts the frame loop. It rests while the canvas is off screen. */
  start() {
    const { r, player, pacer, controls, sound } = this,
      { ambience } = this.level;
    this.last = performance.now();
    this.watch ??= new IntersectionObserver((e) => {
      this.seen = e[e.length - 1].isIntersecting;
      this.hush();
    });
    this.watch.observe(this.o.canvas);
    void this.sharpen();
    r.setAnimationLoop((t) => {
      if (this.busy) return;
      if (this.resting) {
        this.last = t;
        return;
      }
      const pending = t - this.last;
      if (this.idle && pending < 32) return; // 30 frames per second are enough
      if (!pacer.ready(pending)) return;
      this.last = t;
      const dt = Math.min(0.1, Math.max(0.0005, pending / 1000)),
        [w, h] = this.size();
      if (!controls.playing || this.benchmark) player.keys.clear();
      if (this.benchmark && !this.benchmark.image(dt)) this.benchmark = null;
      this.tour?.tick(dt);
      player.update(dt, this.camera);
      sound.ear.copy(this.camera.matrixWorld);
      if (typeof ambience === 'function') sound.ambience = ambience(this.camera.position);
      sound.tick(dt);
      r.info.reset();
      pacer.begin();
      this.render(dt, w, h);
      pacer.end();
      if ((controls.playing || this.measuring) && !this.benchmark) this.quality.tick(pending, this.fresh > 0);
      this.o.onFrame?.(dt, pending / 1000);
    });
  }
  /**
   * How smooth play is on this machine, at full speed for a few seconds. With automatic quality, the settings find
   * their level meanwhile. To call after start(), for instance behind a loading screen.
   */
  async measure(seconds = 3): Promise<Smoothness> {
    const { quality } = this,
      end = performance.now() + seconds * 1000;
    this.measuring++;
    quality.latest = null;
    // off screen nothing is drawn: five more seconds, then the answer is no
    while (!this.closed && performance.now() < end + (quality.latest ? 0 : 5000))
      await new Promise((ok) => setTimeout(ok, 50));
    this.measuring--;
    return quality.latest ?? { fps: 0, gpu: null, scale: this.settings.scale, smooth: false };
  }
  private async sharpen() {
    const alive = () => !this.closed;
    for (const refine of this.refine.splice(0)) await refine?.(alive).catch((e) => alive() && console.warn(e));
  }
  /**
   * Guided tour: the player walks from step to step as if someone held the keys. Resolves to true at the end, to false
   * if play stops before. Call `controls.play(true)` first. fade: darkens the page, then brings it back, around the
   * steps that `cut` to another place.
   */
  guide(steps: readonly TourStep[], fade?: (dark: boolean) => void): Promise<boolean> {
    this.tour?.stop();
    return new Promise((ok) => {
      const { flashlight, sound } = this,
        engine = this;
      this.tour = new Tour(
        this.player,
        steps,
        {
          get hour() {
            return engine.hour;
          },
          get timeScale() {
            return engine.timeScale;
          },
          set timeScale(v) {
            if (engine.timeScale && !v) engine.refresh(false);
            engine.timeScale = v;
          },
          light(on) {
            if (on !== flashlight.lit) sound.click();
            flashlight.lit = on;
          },
          cut: () => this.cutCamera(),
          fade,
        },
        (done) => {
          this.tour = null;
          ok(done);
        },
      );
    });
  }
  /** Measures smoothness along the level's tour and returns a report. */
  runBenchmark(stops = this.level.tour ?? []): Promise<string> {
    if (!stops.length) return Promise.reject(new Error('this level has no benchmark tour'));
    return new Promise((ok) => (this.benchmark = new Benchmark(this, stops, ok)));
  }
}

/** Probe grid holding a single value: uniform indirect light, for checks without a GPU. */
const FLAT = [
  [0.09, 0.012, 0.02, 0.004],
  [0.1, 0.012, 0.022, 0.004],
  [0.125, 0.013, 0.028, 0.005],
];
const plates = () =>
  FLAT.map((v) => {
    const t = new T.Data3DTexture(new Float32Array(v), 1, 1, 1);
    t.type = T.FloatType;
    t.format = T.RGBAFormat;
    t.needsUpdate = true;
    return t;
  });
/** The same light in the compact form the materials read: see the last pass of rtgi.ts. */
const flatProbe = () => {
  const e = Math.floor(Math.log2(Math.max(...FLAT.map(([c]) => c)))) + 1,
    v = FLAT.flatMap(([c, ...d]) => d.map((x) => Math.round((x / c) * 127) + 128)),
    word = (i: number) => (v[i] | (v[i + 1] << 8) | (v[i + 2] << 16) | (v[i + 3] << 24)) >>> 0,
    c = FLAT.reduce((s, [c], i) => s | (Math.round(c * 2 ** (9 - e)) << (9 * i)), (e + 15) << 27) >>> 0,
    t = new T.Data3DTexture(new Uint32Array([c, word(0), word(4), v[8]]), 1, 1, 1);
  t.format = T.RGBAIntegerFormat;
  t.type = T.UnsignedIntType;
  t.internalFormat = 'RGBA32UI';
  t.needsUpdate = true;
  return t;
};
const pixel = () => {
  const t = new T.DataTexture(new Uint8Array(4), 1, 1);
  t.needsUpdate = true;
  return t;
};

/**
 * Compiles programs side by side, without holding up the page. The meshes of a scene, then materials that fill the
 * image. Calling it again only adds what is new.
 */
class Warmer {
  private jobs: Promise<unknown>[] = [];
  private camera = new T.PerspectiveCamera();
  private quad = new T.PlaneGeometry(2, 2);
  constructor(private r: T.WebGLRenderer) {}
  depths(stage: Stage) {
    stage.depth(true);
    const job = this.start(stage.scene);
    stage.depth(false);
    return job;
  }
  stage(stage: Stage) {
    this.depths(stage);
    this.start(stage.scene);
  }
  passes(materials: Iterable<T.Material>) {
    const scene = new T.Scene();
    for (const m of materials) scene.add(new T.Mesh(this.quad, m));
    return this.start(scene);
  }
  start(scene: T.Scene): Promise<unknown> {
    const job = this.r.compileAsync(scene, this.camera);
    this.jobs.push(job);
    // without a flush, Chrome keeps the last compilation waiting for more than twenty seconds
    this.r.getContext().flush();
    return job;
  }
  /** Waits for all of them. tick: share already compiled. */
  async done(tick: (part: number) => void) {
    const { r } = this,
      timer = setInterval(() => {
        r.getContext().flush();
        const all = r.info.programs as unknown as { isReady(): boolean }[];
        tick(all.filter((p) => p.isReady()).length / all.length);
      }, 50);
    await Promise.all(this.jobs).finally(() => clearInterval(timer));
    this.quad.dispose();
  }
}

/** Builds a level and returns the engine, ready to play. Then call start(), and controls.enter() from a click. */
export async function createEngine<L extends Level>(
  create: L | ((e: Toolkit) => L | Promise<L>),
  o: Options,
): Promise<Engine<L>> {
  const test = !!o.test,
    progress = async (t: string, p: number) => {
      o.onProgress?.(t, p);
      await nextTask();
    },
    folder = (o.assets ?? './photoreal/').replace(/\/?$/, '/'),
    asset = (n: string) => folder + n;
  await progress('starting', 0.05);
  const r = new T.WebGLRenderer({
    canvas: o.canvas,
    antialias: false,
    powerPreference: 'high-performance',
    alpha: false,
    stencil: false,
    depth: false,
    preserveDrawingBuffer: test,
  });
  r.outputColorSpace = T.LinearSRGBColorSpace;
  r.toneMapping = T.NoToneMapping;
  r.autoClear = false;
  r.info.autoReset = false;
  r.debug.checkShaderErrors = test || !!o.checkShaders;
  for (const x of ['OES_texture_float_linear', 'EXT_color_buffer_float']) r.getContext().getExtension(x);
  const prepared = o.programs && !test && PreparedPrograms.useful ? new PreparedPrograms(r) : null,
    programs = prepared?.start(o.programs!).catch((e) => console.warn('programs:', e));

  await progress('building the level', 0.12);
  const realtime = (o.lighting ?? (test ? 'flat' : 'realtime')) === 'realtime',
    native = realtime && o.rtx !== 'off' ? Link.open(desktop) : null,
    noise = createNoise(r),
    level = typeof create === 'function' ? await create({ r, noise, test, asset }) : create,
    { world, probes: s, glsl = {}, look = {} } = level;
  if (s.n[2] > 96) throw new Error('at most 96 probes along z (probes.n[2])');

  const detail = o.textures ?? 'full',
    size = o.scans ?? (test || detail === 'light' ? 1024 : 2048),
    // address to load first, then the one that replaces it
    pick = <A>(full: A, light?: A): [A, A?] =>
      detail === 'full' || !light ? [full] : [light, detail === 'progressive' ? full : undefined],
    names = usedScans(level),
    character =
      level.character === false
        ? null
        : (level.character ?? {
            model: asset('character/body.bin'),
            scans: asset('character/scans.bin'),
            light: asset('light/character.bin'),
          });
  const [scans, finer] = pick(
      names.map((n) => asset(`scans/${n}.bin`)),
      names.map((n) => asset(`light/${n}.bin`)),
    ),
    // everything downloads at the same time, while the rest of the engine is built
    layers = loadScans(r, size, scans, finer),
    skin =
      character &&
      loadLayers(r, size, 6, ...pick(() => character.scans, character.light ? () => character.light! : undefined)),
    props = level.props && loadLayers(r, size, level.props.layers, ...pick(level.props.pack, level.props.light)),
    model = character && Body.load(character.model),
    images = Promise.all([layers.ready, skin?.ready, props?.ready]);
  // a failed download is reported where it is awaited, further down
  for (const p of [images, model]) p?.catch(() => {});

  await progress('building the scene', 0.2);
  const [nx, ny, nz] = s.n,
    [g0, g1, g2] = plates();
  // uniforms shared by every program; those of the shadows and reflections are added to them
  const G: Uniforms = {
    uMist: v4(0.0004, 1, 0.1, 0),
    uTime: f(0),
    uFrame: f(0),
    uRefl: f(0),
    uClipY: f(-99),
    uWaterY: f(level.water?.y ?? -999),
    uWet: f(level.look?.dampness ?? 0),
    uRes: { value: new T.Vector2() },
    uFiner: { value: -0.75 },
    uSunDir: v3(0, 1, 0),
    uSunCol: v3(),
    uSkyZen: v3(),
    uSkyHor: v3(),
    uGlow: v3(),
    uGlowDir: { value: new T.Vector2() },
    uSkyline: v4(1e-6, 1e9, 0, 0),
    uMoonDir: v3(0, 1, 0),
    uNight: f(0),
    uGI0: { value: g0 },
    uGI1: { value: g1 },
    uGI2: { value: g2 },
    uGIP: { value: flatProbe() },
    uGIK: f(1.6),
    uGIMin: v3(...s.min),
    uGIScale: v3(1 / (s.cell * nx), 1 / (s.cell * ny), 1 / (s.cell * nz)),
    uGISpan: v3(0.5 / nx, 0.5 / ny, 0.5 / nz),
    uTorchPos: v3(),
    uTorchDir: v3(0, 0, -1),
    uTorchCol: v3(),
    uBouncePos: v3(),
    uBounceCol: v3(),
    uBounceN: v3(0, 1, 0),
    uCaps: list(32, () => new T.Vector4()),
    uCapN: f(0),
    uRip: list(8, () => new T.Vector4(0, 0, -99, 0)),
    uNoise: { value: noise.texture },
    uPtP: list(8, () => new T.Vector4(0, -50, 0, 1)),
    uPtS: { value: Array(8).fill(SOFTNESS) },
    uPtC: list(8, () => new T.Vector3()),
    uVeiled: f(0),
    uBulb: f(0),
    uWaves: v4(1.6, 1, 0.6, 1),
    uFri: { value: new T.Vector2(1.5, 1) },
    uGlint: v4(110, 14, 500, 5),
    uSway: f(0.02),
    uOutdoorExposure: f(1),
    uIndoorExposure: f(1),
    uHoleA: v3(0, -99, 0),
    uHoleB: v3(0, -99, 0),
  };
  const shadows = new Shadows(
      r,
      G,
      level.shadow,
      test,
      level.water?.shimmer === 0 || level.glsl?.bounce ? [] : level.water?.sheets,
    ),
    reflections = new Reflections(r, G, level, test),
    shimmer = level.water && level.water.shimmer !== 0 ? new Shimmer(r, G, level.water.shimmer) : null;
  Object.assign(G, level.uniforms);
  const place = {
      rooms: level.rooms,
      water: level.water,
      mirrors: [reflections.mirrors[0]?.y ?? 0, reflections.mirrors[1]?.y ?? -999],
      horizon: look.horizon,
    },
    library = common(glsl, place);
  const link = await native,
    surfaces = rayUniforms(),
    U: Uniforms = {
      ...G,
      uSetA: { value: layers.A },
      uSetB: { value: layers.B },
      ...reflections.uniforms,
      ...surfaces,
    },
    compiler = new MaterialCompiler(
      level,
      common(glsl, { ...place, packed: true }) + RAY_LIGHT,
      U,
      props ?? null,
      names,
      o.flags,
      // as many as every graphics card has: the programs are the same everywhere
      Math.min(16, r.capabilities.maxTextures),
      r.extensions.has('WEBGL_multi_draw'),
    ),
    clouds = new T.Vector3(),
    { sky } = level,
    image = new Pipeline(r, G, { ...DEFAULT_SETTINGS, ...o.settings }, library, glsl.air, look),
    warmer = new Warmer(r);
  let probes: RTGI | null = null;
  if (realtime) {
    probes = new RTGI(
      r,
      { min: s.min, cell: s.cell, n: s.n },
      G,
      // the hits of the whole grid share one texture: fewer rays on GPUs with small textures or for deep grids
      Math.min(o.rays ?? 192, Math.floor(r.capabilities.maxTextureSize / s.n[2]) - 6),
      library,
      rayHooks(glsl),
    );
    probes.rt3.textures.forEach((t, i) => (G[['uGI0', 'uGI1', 'uGI2', 'uGIP'][i]].value = t));
  }
  await programs;
  // what the indirect light needs, first in the queue. A check compiles only what it draws
  const ahead: Promise<unknown>[] = [];
  if (!test) {
    ahead.push(warmer.passes([...(probes?.passes ?? []), ...shadows.passes, ...compiler.depthsAhead()]));
    for (const scene of [shimmer?.scene, ...(level.scenes ?? [])]) if (scene) ahead.push(warmer.start(scene));
    warmer.passes(Object.values(image.m));
  }
  await progress('building the scene', 0.25);
  let engine: Engine<L> | null = null;
  const stage = new Stage(
    compiler,
    level,
    world,
    U,
    library,
    {
      uClouds: { value: sky?.clouds ?? pixel() },
      uNua: { value: clouds },
      uNu: v4(sky?.offset ?? 0, sky?.drift ?? 0.0000035, sky ? (sky.density ?? 1) : 0, 0),
      uAir: { value: new T.Vector3(sky?.sunlit ?? 2.6, sky?.shaded ?? 1.6, sky ? (sky.blue ?? 0.6) : 0) },
    },
    (m) => engine?.moverChanged(m),
    r,
  );
  ahead.push(warmer.depths(stage));
  await progress('indirect light', 0.35);
  let rtx: Promise<Rays | null> | null = null;
  if (probes) {
    const rays = probes.load(triangles(world, level.materials));
    if (!test) ahead.push(warmer.passes([rays]));
    if (link) {
      const library = common(glsl, { ...place, packed: true, traced: true }) + rayHooks(glsl);
      rtx = Rays.create(
        link,
        r,
        G,
        surfaces,
        s,
        probes,
        library,
        world,
        stage.movers.values(),
        level.materials,
        () => shadows.lamps.gaps,
      ).catch((e) => {
        // the probes light the scene alone, as on any other computer
        console.warn('rays:', e);
        return null;
      });
    }
  }
  // the longest to compile come last: the light settles meanwhile
  if (!test) warmer.passes(compiler.programsAhead());
  warmer.stage(stage);
  const body = await model;
  const player = new Player(world.collisions, level);
  player.place(level.spawn);
  engine = new Engine(
    o,
    r,
    level,
    G,
    clouds,
    shadows,
    reflections,
    shimmer,
    probes,
    stage,
    image,
    player,
    new Flashlight(G, player, level.wall?.bind(level)),
    body && skin ? new Character(body, stage, compiler, skin) : null,
  );
  image.exact = test;
  engine.rtx = await rtx;
  engine.refine = [layers.refine, props?.refine, skin?.refine];
  if (engine.character) {
    warmer.stage(stage); // it has just come in
    warmer.start(engine.character.scene);
  }
  warmer.start(engine.motion.scene);
  await engine.prepare(
    progress,
    Promise.all(ahead),
    Promise.all([images, warmer.done((k) => o.onProgress?.('compiling materials', 0.4 + k * 0.4))]),
  );
  prepared?.stop();
  await progress('ready', 1);
  performance.mark('photoreal:ready');
  return engine;
}
