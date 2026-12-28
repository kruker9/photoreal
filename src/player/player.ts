import * as T from 'three';
import type { Box, Ladder, V3, Viewpoint } from '../level';

export type Terrain = {
  /** Floor height, without props. */
  floor(x: number, z: number, y: number): number;
  /** Depth of water at the feet. */
  wadeDepth?(x: number, z: number, y: number): number;
  ladders?: Ladder[];
};
export type StepEvent = { x: number; y: number; z: number; run: boolean; land: number };
/** Length of a step, in metres. */
export const STEP = { walk: 0.78, run: 1.5 };

/** First-person movement: collisions, stairs, ladders, body and living camera. */
export class Player {
  pos = new T.Vector3();
  vel = new T.Vector3();
  yaw = 0;
  pitch = 0;
  private ty = 0;
  private tp = 0;
  /** Boxes that move: doors, platforms. */
  mob: Box[] = [];
  eye = 1.66;
  crouch = 0;
  grounded = true;
  phase = 0;
  /** Yaw and pitch of the hand from the gaze, in radians: a flashlight never points exactly where one looks. */
  hand = new T.Vector2();
  private handV = new T.Vector2();
  private lag = new T.Vector2();
  amp = 0;
  keys = new Set<string>();
  /** Walk asked by a finger or a gamepad: x to the right, y forward, length 1 at most. Pushed all the way: run. */
  stick = new T.Vector2();
  sensitivity = 1;
  body = 1;
  onStep: (e: StepEvent) => void = () => {};
  wade = 0;
  private land = 0;
  private landV = 0;
  private roll = 0;
  private t = 0;
  private grid = new Map<number, Box[]>();
  private stepY = 0;
  private lookLag = new T.Vector2();
  locked = false;
  /** Velocity to walk at, in metres per second, instead of the keys: guided tours, films. */
  autoMove: T.Vector3 | null = null;
  ladder = false;
  constructor(
    cols: Box[],
    private terrain: Terrain,
  ) {
    for (const b of cols)
      for (let i = Math.floor(b.min[0] / 2); i <= Math.floor(b.max[0] / 2); i++)
        for (let k = Math.floor(b.min[2] / 2); k <= Math.floor(b.max[2] / 2); k++) {
          const h = (i + 500) * 1000 + k + 500;
          let a = this.grid.get(h);
          if (!a) this.grid.set(h, (a = []));
          a.push(b);
        }
  }
  near(x: number, z: number, r: number) {
    const s = new Set<Box>();
    for (let i = Math.floor((x - r) / 2); i <= Math.floor((x + r) / 2); i++)
      for (let k = Math.floor((z - r) / 2); k <= Math.floor((z + r) / 2); k++)
        for (const b of this.grid.get((i + 500) * 1000 + k + 500) ?? []) s.add(b);
    for (const b of this.mob)
      if (z > b.min[2] - r && z < b.max[2] + r && x > b.min[0] - r && x < b.max[0] + r) s.add(b);
    return s;
  }
  look(dx: number, dy: number) {
    const k = 0.0021 * this.sensitivity;
    this.ty -= dx * k;
    this.tp = Math.max(-1.5, Math.min(1.5, this.tp - dy * k));
  }
  setLook(y: number, p: number) {
    this.yaw = this.ty = y;
    this.pitch = this.tp = p;
  }
  /** Puts the player somewhere at once, standing still. */
  place({ position, yaw, pitch = 0 }: Viewpoint) {
    this.pos.set(...position);
    this.vel.set(0, 0, 0);
    this.stepY = this.land = this.landV = 0;
    this.setLook(yaw, pitch);
  }
  /** Yaw and pitch the head is turning to. */
  get heading(): [number, number] {
    return [this.ty, this.tp];
  }
  /** Turns the head towards an angle, with the same smoothing as the mouse. */
  aim(yaw: number, pitch: number) {
    this.ty = yaw;
    this.tp = Math.max(-1.5, Math.min(1.5, pitch));
  }
  /**
   * Which of these points is within arm's reach and in front of the player: the lantern to light, the drawer to open.
   * Gives its index, or -1.
   */
  within(points: readonly V3[], reach = 2): number {
    let best = -1;
    const { pos, yaw } = this;
    points.forEach(([x, y, z], i) => {
      const dx = x - pos.x,
        dz = z - pos.z,
        d = Math.hypot(dx, dz, Math.max(y - pos.y - this.eye, pos.y - y, 0) * 1.4),
        ahead = -Math.sin(yaw) * dx - Math.cos(yaw) * dz;
      if (d >= reach || (d > 0.7 && ahead < 0.15 * d)) return;
      reach = d;
      best = i;
    });
    return best;
  }
  ground(x: number, z: number, y: number) {
    const r = 0.2;
    let g = this.terrain.floor(x, z, y);
    for (const b of this.near(x, z, r)) {
      if (x + r < b.min[0] || x - r > b.max[0] || z + r < b.min[2] || z - r > b.max[2]) continue;
      if (b.max[1] <= y + 0.42 && b.max[1] > g) g = b.max[1];
    }
    return g;
  }
  private push(r: number) {
    const p = this.pos,
      h = this.eye + 0.12;
    for (let it = 0; it < 3; it++)
      for (const b of this.near(p.x, p.z, r + 0.1)) {
        if (b.max[1] <= p.y + 0.42 || b.min[1] >= p.y + h) continue;
        const cx = Math.max(b.min[0], Math.min(b.max[0], p.x)),
          cz = Math.max(b.min[2], Math.min(b.max[2], p.z));
        let dx = p.x - cx,
          dz = p.z - cz;
        const d = Math.hypot(dx, dz);
        if (d >= r) continue;
        if (d > 1e-5) {
          p.x += (dx / d) * (r - d);
          p.z += (dz / d) * (r - d);
        } else {
          const e = [p.x - b.min[0], b.max[0] - p.x, p.z - b.min[2], b.max[2] - p.z],
            k = e.indexOf(Math.min(...e));
          if (k === 0) p.x = b.min[0] - r;
          else if (k === 1) p.x = b.max[0] + r;
          else if (k === 2) p.z = b.min[2] - r;
          else p.z = b.max[2] + r;
        }
      }
  }
  /** Climbs the ladder the player is walking towards. dx, dz: direction of the walk. */
  private climb(dt: number, dx: number, dz: number) {
    const p = this.pos;
    this.ladder = false;
    for (const { position: q, facing: d, top } of this.terrain.ladders ?? []) {
      const x = p.x - q[0],
        z = p.z - q[1];
      if (p.y > top - 0.02 || dx * d[0] + dz * d[1] < 0.35) continue;
      if (Math.abs(x * d[0] + z * d[1]) > 0.75 || Math.abs(x * d[1] - z * d[0]) > 0.45) continue;
      this.ladder = true;
      p.y += 1.5 * dt;
      this.vel.y = 0;
      if (p.y > top - 0.06) {
        // over the edge: one step onto the landing
        p.y = top + 0.02;
        p.x += d[0] * (0.42 - x * d[0] - z * d[1]);
        p.z += d[1] * (0.42 - x * d[0] - z * d[1]);
        this.vel.x += d[0] * 1.2;
        this.vel.z += d[1] * 1.2;
      }
      return;
    }
  }
  update(dt: number, cam: T.PerspectiveCamera) {
    dt = Math.min(dt, 0.05);
    this.t += dt;
    const K = this.keys,
      on = (...c: string[]) => c.some((k) => K.has(k));
    if (on('ArrowLeft')) this.ty += 1.9 * dt;
    if (on('ArrowRight')) this.ty -= 1.9 * dt;
    if (on('ArrowUp')) this.tp = Math.min(1.5, this.tp + 1.4 * dt);
    if (on('ArrowDown')) this.tp = Math.max(-1.5, this.tp - 1.4 * dt);
    const s = 1 - Math.exp(-dt * 48),
      oy = this.yaw,
      op = this.pitch;
    this.yaw += (this.ty - this.yaw) * s;
    this.pitch += (this.tp - this.pitch) * s;
    const wy = (this.yaw - oy) / dt,
      wp = (this.pitch - op) / dt;
    let f = (on('KeyW', 'KeyZ') ? 1 : 0) - (on('KeyS') ? 1 : 0),
      r = (on('KeyD') ? 1 : 0) - (on('KeyA', 'KeyQ') ? 1 : 0);
    const l = Math.hypot(f, r) || 1;
    f /= l;
    r /= l;
    const { stick } = this,
      pushed = stick.length() > 0.12;
    if (pushed) {
      f = stick.y;
      r = stick.x;
    }
    const run = f > 0 && (pushed ? stick.length() > 0.97 && f > 0.8 : on('ShiftLeft', 'ShiftRight')),
      cr = on('KeyC', 'ControlLeft');
    this.crouch += ((cr ? 1 : 0) - this.crouch) * (1 - Math.exp(-dt * 9));
    this.wade = this.terrain.wadeDepth?.(this.pos.x, this.pos.z, this.pos.y) ?? 0;
    const v = (run ? 4.5 : 2.15) * (1 - 0.5 * this.crouch) * (1 - 0.5 * Math.min(1, this.wade));
    const sy = Math.sin(this.yaw),
      cy = Math.cos(this.yaw);
    let tx = (-sy * f + cy * r) * v,
      tz = (-cy * f - sy * r) * v;
    if (this.autoMove) {
      tx = this.autoMove.x;
      tz = this.autoMove.z;
      f = Math.hypot(tx, tz) > 0.02 ? 1 : 0;
    }
    const a = 1 - Math.exp(-dt * (this.grounded ? (f || r ? 9 : 11) : 1.6));
    this.vel.x += (tx - this.vel.x) * a;
    this.vel.z += (tz - this.vel.z) * a;
    const ox = this.pos.x,
      oz = this.pos.z;
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    this.push(0.27);
    this.climb(dt, -sy * f + cy * r, -cy * f - sy * r);
    const g = this.ground(this.pos.x, this.pos.z, this.pos.y);
    if (!this.ladder) {
      this.vel.y -= 14 * dt;
      this.pos.y += this.vel.y * dt;
      if (this.pos.y <= g + 0.001 || (this.grounded && this.vel.y <= 0 && this.pos.y - g < 0.42)) {
        const dy = g - this.pos.y;
        if (!this.grounded && this.vel.y < -2) {
          this.landV -= Math.min(2.6, -this.vel.y * 0.34);
          this.onStep({ x: this.pos.x, y: g, z: this.pos.z, run: true, land: -this.vel.y });
        }
        this.stepY += Math.abs(dy) < 0.5 ? -dy : 0;
        this.pos.y = g;
        this.vel.y = 0;
        this.grounded = true;
      } else this.grounded = false;
      if (this.grounded && on('Space')) {
        this.vel.y = 4.6;
        this.grounded = false;
        this.landV += 0.35;
      }
    }
    this.stepY *= Math.exp(-dt * 11);
    const sp = Math.hypot(this.pos.x - ox, this.pos.z - oz) / dt,
      mv = Math.min(1, sp / 2.15);
    this.amp += ((this.grounded ? mv * (run ? 1.45 : 1) : 0) - this.amp) * (1 - Math.exp(-dt * 7));
    const op_ = this.phase;
    if (this.grounded || this.ladder)
      this.phase += (sp * dt) / (run ? STEP.run : STEP.walk) + (this.ladder ? dt * 1.8 : 0);
    if (Math.floor(op_) !== Math.floor(this.phase) && (mv > 0.15 || this.ladder))
      this.onStep({
        x: this.pos.x + cy * 0.1 * (Math.floor(this.phase) % 2 ? 1 : -1),
        y: this.pos.y,
        z: this.pos.z - sy * 0.1,
        run,
        land: 0,
      });
    this.carry(dt, wy, wp, Math.floor(op_) !== Math.floor(this.phase) && mv > 0.15);
    this.landV += (-this.land * 130 - this.landV * 15) * dt;
    this.land += this.landV * dt;
    // body: sways vertically twice per stride, sideways once, plus breathing
    const B = this.body,
      ph = this.phase * Math.PI,
      A = this.amp * B,
      br = Math.sin(this.t * 1.9),
      br2 = Math.sin(this.t * 1.13 + 1.3),
      bobY = (Math.abs(Math.sin(ph)) ** 1.3 - 0.55) * -0.034 * A,
      bobX = Math.cos(ph) * 0.021 * A;
    this.eye = Math.max(1.66 - 0.72 * this.crouch, Math.min(1.66, this.wade + 0.17));
    this.roll += ((-r * 0.011 * mv - wy * 0.0042) * B - this.roll) * (1 - Math.exp(-dt * 6));
    this.lookLag.x += (Math.max(-3, Math.min(3, wy)) - this.lookLag.x) * (1 - Math.exp(-dt * 8));
    this.lookLag.y += (Math.max(-3, Math.min(3, wp)) - this.lookLag.y) * (1 - Math.exp(-dt * 8));
    cam.position.set(
      this.pos.x + cy * bobX,
      this.pos.y + this.eye + bobY + this.stepY + this.land * B + br * 0.0035 * B,
      this.pos.z - sy * bobX,
    );
    cam.rotation.set(
      this.pitch + (Math.sin(ph * 2 + 0.6) * 0.0042 * A + br * 0.0021 * B + this.land * 0.16 * B),
      this.yaw + (Math.cos(ph) * 0.0036 * A + br2 * 0.0015 * B),
      this.roll + Math.sin(ph + 0.4) * 0.0052 * A + br2 * 0.0011 * B,
      'YXZ',
    );
    // the head draws back a little when it bows
    const bow = Math.min(1, Math.max(0, (-this.pitch - 0.6) / 0.75)),
      back = 0.05 * bow * bow * (3 - 2 * bow);
    cam.position.x += sy * back;
    cam.position.z += cy * back;
    cam.updateMatrixWorld(true);
  }
  /**
   * Where the hand points, away from the gaze: it follows the head a moment later and a little too far, rises and falls
   * with each step, swings from side to side every two, and takes the shock of the foot on the ground.
   */
  private carry(dt: number, wy: number, wp: number, step: boolean) {
    const { hand, handV, lag, phase, t } = this,
      ph = phase * Math.PI,
      // no two steps are alike
      uneven = (n: number) => {
        const i = Math.floor(phase),
          f = phase - i,
          at = (j: number) => Math.abs((Math.sin(j * 12.9898 + n * 78.233) * 43758.5453) % 1);
        return 0.72 + 0.56 * (at(i) + (at(i + 1) - at(i)) * f * f * (3 - 2 * f));
      },
      // walking moves the beam by about a degree, running by three
      far = this.amp ** 3 * this.body,
      clamp = (v: number) => Math.max(-3, Math.min(3, v));
    if (step) handV.y -= 0.1 * far;
    // springs: a turn of the head leaves the hand behind
    handV.x += ((-clamp(wy) * 0.07 - lag.x) * 190 - handV.x * 15) * dt;
    handV.y += ((-clamp(wp) * 0.055 - lag.y) * 190 - handV.y * 15) * dt;
    lag.addScaledVector(handV, dt);
    hand.set(
      lag.x +
        0.0088 * far * uneven(1) * (Math.cos(ph) + 0.16 * Math.cos(3 * ph + 0.7)) +
        0.0011 * (Math.sin(t * 0.83) + 0.6 * Math.sin(t * 2.17 + 1)),
      lag.y +
        0.0125 * far * uneven(2) * (Math.abs(Math.sin(ph + 0.35)) ** 1.3 - 0.55) +
        0.0009 * (Math.sin(t * 1.27 + 2) + 0.7 * Math.sin(t * 2.71)),
    );
  }
  /** Capsules of the body (animated legs) for the cast shadow. */
  caps(out: T.Vector4[]) {
    const p = this.pos,
      y = p.y,
      c = Math.cos(this.yaw),
      s = Math.sin(this.yaw),
      ph = this.phase * Math.PI,
      sw = Math.sin(ph) * 0.3 * Math.min(1, this.amp),
      k = 1 - 0.42 * this.crouch,
      P = (r: number, h: number, f: number) => [p.x + c * r - s * f, y + h, p.z - s * r - c * f] as const;
    let n = 0;
    const add = (a: readonly number[], ra: number, b: readonly number[], rb: number) => {
      out[n++].set(a[0], a[1], a[2], ra);
      out[n++].set(b[0], b[1], b[2], rb);
    };
    const b = -0.12;
    add(P(0, 1.655 * k, b + 0.03), 0.092, P(0, 1.75 * k, b + 0.015), 0.1);
    add(P(0, 1.5 * k, b), 0.075, P(0, 1.62 * k, b + 0.02), 0.06); // head, neck
    add(P(-0.175, 1.42 * k, b), 0.082, P(0.175, 1.42 * k, b), 0.082);
    add(P(-0.075, 1.36 * k, b), 0.135, P(-0.055, 0.98 * k, b), 0.13);
    add(P(0.075, 1.36 * k, b), 0.135, P(0.055, 0.98 * k, b), 0.13); // shoulders, jacket
    add(P(-0.06, 1.38 * k, b - 0.17), 0.13, P(0.05, 1.08 * k, b - 0.18), 0.15); // backpack
    for (const q of [-1, 1]) {
      const f = sw * q,
        kn = P(q * 0.1, 0.52 * k, b + f * 0.62 + 0.03 + 0.25 * this.crouch),
        an = P(q * 0.115, 0.08 + Math.max(0, -f) * 0.25, b + f);
      add(P(q * 0.08, 0.95 * k, b), 0.105, kn, 0.078);
      add(kn, 0.075, an, 0.056);
      const el = P(q * 0.265, 1.12 * k, b - f * 0.35);
      add(P(q * 0.2, 1.4 * k, b), 0.07, el, 0.056);
      add(el, 0.054, P(q * 0.245, 0.9 * k, b - f * 0.7 + 0.12), 0.046);
    }
    return n;
  }
}
