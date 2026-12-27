import * as T from 'three';
import type { Instances, Uniforms, World } from '../../level';
import { packNormal, triangles, type Tris } from '../../geometry/triangles';
import type { Material } from '../../materials/types';
import type { Grid, RTGI } from '../rtgi';
import type { Mover } from '../stage';
import { Block } from './block';
import { Copies } from './copies';
import type { Link, Op, Placed } from './link';
import {
  BINS,
  CELLS,
  KEPT,
  LEARNING,
  OWN,
  POLISH,
  programs,
  SHADOWS,
  SMOOTHINGS,
  SUM_LEVELS,
  SUMS_LENGTH,
} from './programs';

/** The rays see a little more than the image, for its edges to have their light when the camera turns. */
const MARGIN = 1.08;
/** Triangles beyond which an object gives the rays its lighter version. */
const HEAVY = 30000;
/** Bands of the image for the longest program. */
const BANDS = 8;
const groups = (n: number) => Math.ceil(n / 8);

type Part = { mover: Mover; mesh: string; number: number; mask: number; placed: T.Matrix4 };
/** One pass over the image, sent in one or several parts. */
interface Job {
  parts: Op[][];
  passes: Record<string, number>;
  finish(data: ArrayBuffer): void;
}
/** The three rows of a matrix, from its place in a list. */
const rows = (e: ArrayLike<number>, o = 0) =>
  [0, 1, 2].flatMap((i) => [e[o + i], e[o + i + 4], e[o + i + 8], e[o + i + 12]]);

/** Triangles sorted for the native program, the opaque ones first. */
function sorted({ n, pos, col, nor }: Tris) {
  const order = new Uint32Array(n);
  let opaque = 0,
    last = n;
  for (let i = 0; i < n; i++) order[col[i * 4 + 3] ? --last : opaque++] = i;
  const corners = new Float32Array(n * 9),
    tints = new Uint8Array(n * 4),
    normals = new Uint16Array(n * 6);
  order.forEach((from, to) => {
    normals.set(nor!.subarray(from * 6, from * 6 + 6), to * 6);
    corners.set(pos.subarray(from * 9, from * 9 + 9), to * 9);
    tints.set(col.subarray(from * 4, from * 4 + 4), to * 4);
  });
  return { n, opaque, corners, tints, normals };
}
/** Triangles of a moving part, around its own origin. */
function partTriangles(m: Mover, materials: Record<string, Material>): Tris | null {
  const solid = [...m.piece.geos].filter(([k]) => materials[k]?.albedo);
  if (!solid.length || m.piece.copies) return null;
  const all = solid.map(([k, geo]) => ({ albedo: materials[k].albedo!, g: geo.index ? geo.toNonIndexed() : geo })),
    n = all.reduce((s, { g }) => s + g.attributes.position.count / 3, 0),
    pos = new Float32Array(n * 9),
    col = new Uint8Array(n * 4),
    nor = new Uint16Array(n * 6);
  let t = 0;
  for (const { albedo, g } of all) {
    const { position, color, normal } = g.attributes;
    for (let i = 0; i < position.count; i++) {
      pos.set([position.getX(i), position.getY(i), position.getZ(i)], ((t + i / 3) | 0) * 9 + (i % 3) * 3);
      packNormal(nor, (t * 3 + i) * 2, normal.getX(i), normal.getY(i), normal.getZ(i));
      if (i % 3 === 0)
        albedo.forEach((a, k) => {
          col[(t + i / 3) * 4 + k] = Math.min(0.85, a * (color ? color.getComponent(i, k) : 1)) * 255 + 0.5;
        });
    }
    t += position.count / 3;
  }
  return { n, pos, col, nor };
}

/** Triangles of a repeated object, around its own origin: those that count in the light and are not in the level's. */
function objectTriangles({ geo, lod, mean, c, bake, shadow }: Instances): Tris | null {
  if (bake || !shadow || !mean || !c.length) return null;
  const heavy = (geo.index ?? geo.attributes.position).count > HEAVY * 3,
    g = heavy && lod?.[0] ? lod[0] : geo,
    { position, normal } = g.attributes,
    n = (g.index ?? position).count / 3,
    pos = new Float32Array(n * 9),
    col = new Uint8Array(n * 4),
    nor = new Uint16Array(n * 6);
  let tint = 0;
  for (let i = 2; i < c.length; i += 3) tint += (Math.abs(c[i]) * 3) / c.length;
  for (let i = 0; i < n * 3; i++) {
    const v = g.index ? g.index.getX(i) : i;
    pos.set([position.getX(v), position.getY(v), position.getZ(v)], i * 3);
    packNormal(nor, i * 2, normal.getX(v), normal.getY(v), normal.getZ(v));
  }
  for (let i = 0; i < n; i++) mean.forEach((a, k) => k < 3 && (col[i * 4 + k] = Math.min(0.85, a * tint) * 255 + 0.5));
  return { n, pos, col, nor };
}

const picture = (data: Uint32Array, w: number, h: number) => {
  const t = new T.DataTexture(data, w, h, T.RGBAIntegerFormat, T.UnsignedIntType);
  t.internalFormat = 'RGBA32UI';
  t.needsUpdate = true;
  return t;
};

/** GLSL the materials read the light of the rays with. It answers nothing where no rays are cast. */
export const RAY_LIGHT = /* glsl */ `
uniform highp usampler2D uRays;
uniform mat4 uRaysView; // world to the screen of the rays
uniform vec4 uRaysInfo; // its size in pixels, the width of a pixel one metre away, share of the rays in the light
const float POLISH = ${POLISH};
vec3 raysWay(uint v) {
  vec2 o = vec2(v & 255u, v >> 8 & 255u) / 255. * 2. - 1.;
  vec3 m = vec3(o, 1. - abs(o.x) - abs(o.y));
  float r = max(-m.z, 0.);
  m.xy += vec2(m.x >= 0. ? -r : r, m.y >= 0. ? -r : r);
  return normalize(m);
}
vec3 raysColour(uint v) {
  return vec3(v & 511u, v >> 9 & 511u, v >> 18 & 511u) * exp2(float(int(v >> 27) - 29));
}
// light the rays have found around p, and how sure it is: nothing where they saw something else, or were not cast. way:
// where it comes from; mirrored: what a surface of roughness POLISH sends back towards the eye; open: shares of
// the lamps that light this place and of the windows it would mirror, that nothing hides
vec4 rayLight(vec3 p, vec3 n, float nv, out vec3 way, out vec3 mirrored, out vec2 open_) {
  vec4 q = uRaysView * vec4(p, 1.), c = vec4(0.);
  way = mirrored = vec3(0.);
  open_ = vec2(0.);
  if (uRaysInfo.w <= 0. || q.w <= .02) return c;
  vec2 s = (q.xy / q.w * .5 + .5) * uRaysInfo.xy - .5, b = floor(s), f = s - b;
  if (any(lessThan(s, vec2(-.5))) || any(greaterThan(s, uRaysInfo.xy - .5))) return c;
  float slack = q.w * (.004 + 1.5 * uRaysInfo.z / max(nv, .04));
  for (int i = 0; i < 4; i++) {
    vec2 e = vec2(float(i & 1), float(i >> 1)), k = mix(1. - f, f, e);
    uvec4 t = texelFetch(uRays, ivec2(clamp(b + e, vec2(0.), uRaysInfo.xy - 1.)), 0);
    if (t.y == 0u) continue;
    float z = unpackHalf2x16(t.y & 0xffffu).x,
      w = (k.x * k.y + .002) * sat(2. - abs(z - q.w) / slack) * smoothstep(.6, .9, dot(raysWay(t.y >> 16), n));
    c += vec4(raysColour(t.x), 1.) * w;
    mirrored += raysColour(t.z) * w;
    way += raysWay(t.w) * w;
    open_ += vec2(t.w >> 16 & 255u, t.w >> 24) / 255. * w;
  }
  if (c.a <= 1e-4) return vec4(0.);
  mirrored /= c.a;
  open_ /= c.a;
  return vec4(c.rgb / c.a, smoothstep(.0, .12, c.a) * uRaysInfo.w);
}
`;
export const rayUniforms = (): Uniforms => ({
  uRays: { value: picture(new Uint32Array(4), 1, 1) },
  uRaysView: { value: new T.Matrix4() },
  uRaysInfo: { value: new T.Vector4() },
});

/**
 * Light received by each pixel, found by rays on the dedicated cores of the graphics card. The native program computes
 * it beside the image, which reads the latest result: a pixel finds its light by its place in the world, so an image or
 * two of delay do not show. Where there is none, the probes of rtgi.ts light the surface as they do without rays.
 */
export class Rays {
  /** Milliseconds of the last pass on the graphics card, and from one result to the next. */
  cost = 0;
  /** The same for each of its programs. */
  passes: Record<string, number> = {};
  /** Images received. */
  received = 0;
  /** Images the memory of the rays holds when nothing changes. */
  memory = 48;
  /** Resolution, compared with the image. */
  scale = 0.5;
  /** Share of the time of the graphics card they may take. */
  share = 0.35;
  /** Most answers in a second. */
  rate = 60;
  /** The native program answered with an error or stopped: the probes are back alone. */
  failed: string | null = null;
  /** The light asked for last, once it is there. */
  latest: Promise<void> = Promise.resolve();
  /** Requests on their way: while one answer travels, the card already works on the next. */
  private asked = 0;
  private job: Job | null = null;
  /** When the next pass may start, when the last image was drawn, and the usual time between two. */
  private next = 0;
  private last = 0;
  private pace = 16;
  /** What each program takes when the image does not get in its way: the least seen, slowly forgotten. */
  private usual: Record<string, number> = {};
  private shown = 0;
  private size = [0, 0];
  private turn = 0;
  private image = 0;
  private forget = true;
  private own: Uniforms;
  private before = new T.Matrix4();
  private texture: T.DataTexture | null = null;
  private slices: { data: Uint32Array; z: number[] }[] = [];
  private reading: { sync: WebGLSync; buffer: WebGLBuffer; z: number[] } | null = null;
  private frame: WebGLFramebuffer;
  private copies: Copies;
  private constructor(
    private link: Link,
    private r: T.WebGLRenderer,
    private G: Uniforms,
    private surfaces: Uniforms,
    private grid: Grid,
    private probes: RTGI,
    private block: Block,
    private fixed: Placed[],
    private movers: Part[],
    gaps: () => number[],
  ) {
    const vector = () => ({ value: new T.Vector3() }),
      matrix = () => ({ value: new T.Matrix4() });
    this.own = {
      uView: matrix(),
      uViewBack: matrix(),
      uViewBefore: matrix(),
      uFromSun: matrix(),
      uEye: vector(),
      uEyeBefore: vector(),
      cameraPosition: vector(),
      uAhead: vector(),
      uSize: { value: new T.Vector2() },
      uGIN: { value: new T.Vector3(...grid.n) },
      uDraw: { value: 0 },
      uBand: { value: 0 },
      uKeep: { value: 0 },
      uT: probes.tune,
      uT2: probes.outside,
      uLampGap: {
        get value() {
          return gaps();
        },
      } as T.IUniform,
    };
    this.frame = (r.getContext() as WebGL2RenderingContext).createFramebuffer()!;
    this.copies = new Copies(r, G, block.textures);
    link.lost = () => this.stop('the program stopped');
    for (let z = 0; z < grid.n[2]; z++) probes.changed.add(z);
  }

  /** Gives the level to the native program and prepares it. */
  static async create(
    link: Link,
    r: T.WebGLRenderer,
    G: Uniforms,
    surfaces: Uniforms,
    grid: Grid,
    probes: RTGI,
    /** GLSL of the light and of the level, written for rays: see `traced` in glsl/hooks.ts. */
    library: string,
    world: World,
    movers: Iterable<Mover>,
    materials: Record<string, Material>,
    gaps: () => number[],
  ): Promise<Rays> {
    const block = new Block('uniform vec3 cameraPosition;\n' + OWN + library),
      parts: {
        mover?: Mover;
        places?: ArrayLike<number>;
        mesh: string;
        mask: number;
        list: ReturnType<typeof sorted>;
      }[] = [],
      casts = (material: string) => materials[material]?.shadow !== false;
    for (const mask of [255, 255 - SHADOWS]) {
      const list = sorted(triangles(world, materials, (k) => casts(k) === (mask === 255), true));
      if (list.n) parts.push({ mesh: `level ${mask}`, mask, list, places: new T.Matrix4().elements });
    }
    world.instances?.forEach((o, i) => {
      const list = objectTriangles(o);
      if (list) parts.push({ mesh: `object ${i}`, mask: 255, list: sorted(list), places: o.m });
    });
    for (const mover of movers) {
      const list = partTriangles(mover, materials);
      if (list) {
        const mask = mover.piece.shadow === false ? 255 - SHADOWS : 255;
        parts.push({ mover, mask, mesh: `part ${mover.piece.name}`, list: sorted(list) });
      }
    }
    const n = parts.reduce((s, { list }) => s + list.n, 0),
      starts = new Uint32Array(parts.length * 2),
      ops: Op[] = [
        { op: 'buffer', name: 'uCorners', length: n * 36 },
        { op: 'buffer', name: 'uTints', length: n * 4 },
        { op: 'buffer', name: 'uNormals', length: n * 12 },
        { op: 'buffer', name: 'uParts', length: starts.byteLength },
        { op: 'buffer', name: 'globals', length: block.floats.byteLength },
        { op: 'buffer', name: 'uGIP', length: grid.n[0] * grid.n[1] * grid.n[2] * 16 },
        { op: 'buffer', name: 'uGuide', length: grid.n[0] * grid.n[1] * grid.n[2] * BINS * 4 },
        { op: 'buffer', name: 'uFound', length: grid.n[0] * grid.n[1] * grid.n[2] * BINS * 8 },
        { op: 'buffer', name: 'uPatches', length: CELLS * CELLS * 16 },
        { op: 'buffer', name: 'uSums', length: SUMS_LENGTH * 4 },
      ];
    let at = 0;
    parts.forEach(({ mesh, list }, i) => {
      starts.set([at, list.opaque], i * 2);
      ops.push(
        { op: 'write', name: 'uCorners', to: at * 36, data: list.corners },
        { op: 'write', name: 'uTints', to: at * 4, data: list.tints },
        { op: 'write', name: 'uNormals', to: at * 12, data: list.normals },
        { op: 'mesh', name: mesh, opaque: list.opaque, crossed: list.n - list.opaque, data: list.corners },
      );
      at += list.n;
    });
    ops.push({ op: 'write', name: 'uParts', data: starts });
    ops.push(...programs(block, (k) => (G[k]?.value as T.Texture | null)?.wrapS === T.RepeatWrapping));
    await link.send(ops);
    const fixed: Placed[] = [],
      placed: Part[] = [];
    parts.forEach(({ mover, places, mesh, mask }, number) => {
      if (mover) placed.push({ mover, mesh, mask, number, placed: new T.Matrix4().makeScale(0, 0, 0) }); // nowhere yet
      for (let o = 0; places && o < places.length; o += 16) fixed.push({ mesh, mask, number, matrix: rows(places, o) });
    });
    return new Rays(link, r, G, surfaces, grid, probes, block, fixed, placed, gaps);
  }

  /** The light has jumped: what the rays remember is of no use. */
  reset() {
    this.forget = true;
  }
  /** Back to the probes alone, for good. */
  stop(reason: string) {
    if (this.failed) return;
    this.failed = reason;
    if (reason !== 'closed') console.warn('rays:', reason);
    this.surfaces.uRaysInfo.value.w = 0;
    this.link.close();
    this.copies.dispose();
  }

  /** Slices of the probes that have changed, read without making the graphics card wait. */
  private readProbes() {
    const gl = this.r.getContext() as WebGL2RenderingContext,
      [nx, ny] = this.grid.n,
      { changed } = this.probes;
    if (this.reading) {
      const { sync, buffer, z } = this.reading;
      if (gl.clientWaitSync(sync, 0, 0) === gl.TIMEOUT_EXPIRED) return;
      const data = new Uint32Array(nx * ny * 4 * z.length);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, buffer);
      gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, data);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      gl.deleteBuffer(buffer);
      gl.deleteSync(sync);
      this.slices.push({ data, z });
      this.reading = null;
    }
    if (!changed.size) return;
    const z = [...changed].slice(0, 32),
      buffer = gl.createBuffer()!,
      { __webglTexture: texture } = this.r.properties.get(this.probes.rt3.textures[3]) as {
        __webglTexture: WebGLTexture;
      };
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, buffer);
    gl.bufferData(gl.PIXEL_PACK_BUFFER, nx * ny * 16 * z.length, gl.STREAM_READ);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.frame);
    z.forEach((s, i) => {
      changed.delete(s);
      gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, texture, 0, s);
      gl.readPixels(0, 0, nx, ny, gl.RGBA_INTEGER, gl.UNSIGNED_INT, i * nx * ny * 16);
    });
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    this.r.state.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.reading = { sync: gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!, buffer, z };
    gl.flush();
  }

  private resize(w: number, h: number): Op[] {
    if (this.size[0] === w && this.size[1] === h) return [];
    this.size = [w, h];
    this.forget = true;
    this.usual = {};
    const pair = w * h * 8;
    return Object.entries({
      ...{ geo0: pair, geo1: pair, moments0: pair, moments1: pair },
      ...{ new: pair * KEPT, sum0: pair * KEPT, sum1: pair * KEPT },
      ...{ smooth0: pair * 2, smooth1: pair * 2, sent: pair * 2 },
    }).map(([name, length]) => ({ op: 'buffer', name, length }));
  }
  /** Moving parts at their current place, when one has moved. */
  private place(): Op[] {
    if (this.image && this.movers.every(({ mover, placed }) => mover.matrix.equals(placed))) return [];
    return [
      {
        op: 'scene',
        name: 'uWorld',
        instances: [
          ...this.fixed,
          ...this.movers.map(({ mover, mesh, mask, number, placed }) => ({
            mesh,
            mask,
            number,
            matrix: rows(placed.copy(mover.matrix).elements),
          })),
        ],
      },
    ];
  }

  /**
   * The same as `update` during play, a little at each image: the work is cut into parts that take the graphics card a
   * `share` of the time of an image, so that no image waits longer than the others.
   */
  ask(cam: T.PerspectiveCamera, w: number, h: number, keep: number) {
    const now = performance.now();
    this.pace += (Math.min(50, Math.max(4, now - this.last)) - this.pace) * 0.1;
    this.last = now;
    if (this.failed) return;
    this.readProbes();
    if (!this.job) {
      if (this.asked > 1 || now < this.next) return;
      this.next = now + 900 / this.rate;
      this.job = this.start(cam, w, h, keep, this.pace * this.share);
    }
    this.latest = this.proceed(this.job);
  }
  /**
   * Asks for the light of this view, unless two answers are still on their way. w × h: the image. keep: share of
   * the memory to use, less when the light changes. The answer comes when the image can read the light.
   */
  update(cam: T.PerspectiveCamera, w: number, h: number, keep: number): Promise<void> {
    if (this.failed) return this.latest;
    while (this.job) this.latest = this.proceed(this.job);
    this.readProbes();
    if (this.asked > 1) return this.latest;
    return (this.latest = this.proceed(this.start(cam, w, h, keep, Infinity)));
  }
  /** Sends the next part of a pass. */
  private proceed(job: Job): Promise<void> {
    const ops = job.parts.shift()!,
      over = !job.parts.length;
    this.job = over ? null : job;
    return this.link.send(ops).then(
      ({ data, times }) => {
        ops
          .filter((o) => o.op === 'run')
          .forEach(({ program }, i) => (job.passes[program] = (job.passes[program] ?? 0) + times[i]));
        if (over) job.finish(data);
      },
      (e: Error) => this.stop(e.message),
    );
  }
  /** Prepares a pass, cut into parts of `budget` milliseconds. */
  private start(cam: T.PerspectiveCamera, w: number, h: number, keep: number, budget: number): Job {
    this.asked++;
    const { own, G, usual } = this,
      ops: Op[] = [
        ...this.resize(Math.max(8, Math.round(w * this.scale)), Math.max(8, Math.round(h * this.scale))),
        ...this.place(),
        ...this.copies.take(),
      ],
      [sw, sh] = this.size,
      projection = cam.projectionMatrix.clone();
    projection.elements[0] /= MARGIN;
    projection.elements[5] /= MARGIN;
    const view = own.uView.value.multiplyMatrices(projection, cam.matrixWorldInverse).clone() as T.Matrix4;
    own.uViewBack.value.copy(view).invert();
    own.uViewBefore.value.copy(this.before);
    this.before.copy(view);
    own.uFromSun.value.copy(G.uShadowM.value).invert();
    own.uEyeBefore.value.copy(own.uEye.value);
    own.uEye.value.copy(cam.position);
    own.cameraPosition.value.copy(cam.position);
    cam.getWorldDirection(own.uAhead.value);
    own.uSize.value.set(sw, sh);
    const image = (own.uDraw.value = ++this.image);
    own.uKeep.value = this.forget ? 0 : Math.round(this.memory * keep);
    this.forget = false;
    ops.push({ op: 'write', name: 'globals', data: this.block.fill({ ...G, ...own }) });
    const [nx, ny] = this.grid.n;
    for (const { data, z } of this.slices.splice(0))
      z.forEach((s, i) =>
        ops.push({
          op: 'write',
          name: 'uGIP',
          to: s * nx * ny * 16,
          data: data.subarray(i * nx * ny * 4, (i + 1) * nx * ny * 4),
        }),
      );
    const a = this.turn,
      b = (this.turn = 1 - a),
      names = {
        uGeo: `geo${b}`,
        uGeoBefore: `geo${a}`,
        uSum: `sum${b}`,
        uSumBefore: `sum${a}`,
        uMoments: `moments${b}`,
        uMomentsBefore: `moments${a}`,
        uNew: 'new',
        uSent: 'sent',
      },
      all: [number, number, number] = [groups(sw), groups(sh), 1],
      run = (program: string, with_: Record<string, string> = {}, size = all): Op => ({
        op: 'run',
        program,
        groups: size,
        with: { ...names, ...with_ },
      }),
      square = (n: number): [number, number, number] => [groups(n), groups(n), 1],
      // the longest program goes over the image in bands
      lines = Math.ceil(sh / BANDS / 8) * 8,
      band = this.block.fields.find(({ name }) => name === 'uBand')!.at * 4,
      first = [
        run('patches', {}, square(CELLS)),
        ...SUM_LEVELS.map(([program, side]) => run(program, {}, square(side))),
        run('learn', {}, [groups(nx), groups(ny), Math.ceil(this.grid.n[2] / LEARNING)]),
      ],
      /** What a program should take, in milliseconds. */
      time = (op: Op) => (op.op === 'run' ? (usual[op.program] ?? 0.5) : 0),
      steps: { ops: Op[]; takes: number }[] = [
        { ops: [...ops, ...first], takes: first.reduce((s, op) => s + time(op), 0) },
        ...Array.from({ length: Math.ceil(sh / lines) }, (_, i) => ({
          ops: [
            { op: 'write', name: 'globals', to: band, data: new Int32Array([i * lines]) } as Op,
            run('gather', {}, [groups(sw), groups(lines), 1]),
          ],
          takes: (usual.gather ?? 16) / BANDS,
        })),
        ...[
          run('remember'),
          run('doubt', { uTo: 'smooth0' }),
          ...Array.from({ length: SMOOTHINGS }, (_, i) =>
            run(`smooth${i}`, { uFrom: `smooth${i & 1}`, uTo: `smooth${1 - (i & 1)}` }),
          ),
          run('send', { uFrom: `smooth${SMOOTHINGS & 1}` }),
        ].map((op) => ({ ops: [op], takes: time(op) })),
      ],
      parts: Op[][] = [[]];
    let room = budget;
    for (const { ops, takes } of steps) {
      if (takes > room && parts.at(-1)!.length) {
        parts.push([]);
        room = budget;
      }
      parts.at(-1)!.push(...ops);
      room -= takes;
    }
    parts.at(-1)!.push({ op: 'read', name: 'sent', size: sw * sh * 16 });
    const passes: Record<string, number> = {},
      pixel = (2 * MARGIN) / (cam.projectionMatrix.elements[5] * sh);
    return {
      parts,
      passes,
      finish: (data) => {
        this.asked--;
        this.received++;
        this.passes = passes;
        this.cost = 0;
        for (const [name, takes] of Object.entries(passes)) {
          this.cost += takes;
          usual[name] = Math.min(takes, (usual[name] ?? Infinity) * 1.03);
        }
        if (this.failed || image < this.shown) return;
        this.shown = image;
        this.show(new Uint32Array(data), sw, sh, view, pixel);
      },
    };
  }
  /** Hands the light to the materials. */
  private show(data: Uint32Array, w: number, h: number, view: T.Matrix4, pixel: number) {
    const { uRays, uRaysView, uRaysInfo } = this.surfaces;
    if (this.texture?.image.width !== w || this.texture.image.height !== h) {
      this.texture?.dispose();
      uRays.value = this.texture = picture(data, w, h);
    }
    this.texture.image.data = data;
    this.texture.needsUpdate = true;
    uRaysView.value.copy(view);
    uRaysInfo.value.set(w, h, pixel, 1);
  }
  dispose() {
    this.stop('closed');
  }
}
