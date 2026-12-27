import * as T from 'three';
import type { Floating, Floats } from './level';

type Body = Floating & {
  axis: number;
  vx: number;
  vz: number;
  turning: number;
  /** Its own phase, so that no two of them sway together. */
  phase: number;
  /** How shaken it is: it rocks more, then settles. */
  shaken: number;
  /** Rolling of a ball. */
  spin: T.Quaternion;
  matrix: T.Matrix4;
  /** Time of its last ripple. */
  rippled: number;
};
/** Who wades nearby. */
export type Wader = { x: number; z: number; vx: number; vz: number; inWater: boolean };

/**
 * Things that float: they drift with the draught, turn, bump into the edges and into each other, and move aside when
 * the player wades through.
 */
export class Buoyancy {
  readonly bodies: Body[];
  private banks: Floats['banks'];
  private v = new T.Vector3();
  private turn = new T.Euler();
  private q = new T.Quaternion();
  private one = new T.Vector3(1, 1, 1);
  constructor(
    { parts, banks }: Floats,
    private level: number,
    /** Ring on the water: place and force. */
    private ripple: (x: number, z: number, force: number) => void,
    /** Two of them touch: place, and speed in metres per second. */
    private knock: (x: number, z: number, speed: number) => void,
  ) {
    this.banks = banks;
    this.bodies = parts.map((p, i) => ({
      axis: 0,
      ...p,
      vx: 0,
      vz: 0,
      turning: 0,
      phase: i * 2.7,
      shaken: 0,
      spin: new T.Quaternion(),
      matrix: new T.Matrix4(),
      rippled: 0,
    }));
  }
  /** Discs that make up the outline: one, or three along the axis. */
  private outline(b: Body): [number, number][] {
    if (!b.axis) return [[b.x, b.z]];
    const s = Math.sin(b.angle) * b.axis,
      c = Math.cos(b.angle) * b.axis;
    return [
      [b.x + s, b.z + c],
      [b.x, b.z],
      [b.x - s, b.z - c],
    ];
  }
  /** Pushes a point of the outline: it moves, and turns around its middle. */
  private push(b: Body, x: number, z: number, ix: number, iz: number) {
    b.vx += ix;
    b.vz += iz;
    if (b.axis) b.turning += ((z - b.z) * ix - (x - b.x) * iz) / (b.axis * b.axis * 0.55 + b.radius * b.radius);
    else b.turning += (ix * 0.7 - iz * 0.5) * 0.8;
  }
  /** Draught, waves and friction. */
  private drift(b: Body, t: number, h: number) {
    const light = 1 / (1 + b.mass * 0.35),
      gust = (0.5 + 0.5 * Math.sin(t * 0.083 + b.phase * 1.9)) * h * (1 + light * 2);
    b.vx += (0.01 * Math.sin(t * 0.11 + b.phase * 2.1) + 0.007 * Math.sin(t * 0.047 + b.phase)) * gust;
    b.vz += (0.009 * Math.cos(t * 0.093 + b.phase * 1.3) + 0.006 * Math.sin(t * 0.039 + b.phase * 3)) * gust;
    b.turning += 0.012 * Math.sin(t * 0.13 + b.phase * 4) * h;
  }
  /** The leg of the player drives the water ahead of it: things leave even before they are touched. */
  private flee(b: Body, w: Wader, h: number) {
    const light = 1 / (1 + b.mass * 0.35),
      speed = Math.hypot(w.vx, w.vz),
      reach = b.radius + 0.24;
    for (const [x, z] of this.outline(b)) {
      const dx = x - w.x,
        dz = z - w.z,
        d = Math.hypot(dx, dz) || 1e-3,
        nx = dx / d,
        nz = dz / d;
      if (d < reach) {
        const k = Math.max(0, (w.vx - b.vx) * nx + (w.vz - b.vz) * nz) + (reach - d) * 7;
        this.push(b, x, z, nx * k * 0.5, nz * k * 0.5);
        b.x += nx * (reach - d) * 0.5;
        b.z += nz * (reach - d) * 0.5;
        b.shaken = Math.min(1.6, b.shaken + 0.25 + speed * 0.2);
      } else if (d < reach + 1.5 && speed > 0.2) {
        const k = speed * 1.9 * Math.exp(-(d - reach) * 2.1) * h * (0.5 + light);
        this.push(b, x, z, nx * k, nz * k);
        b.shaken = Math.min(1.6, b.shaken + speed * h * 1.4 * Math.exp(-(d - reach) * 1.6));
      }
    }
  }
  /** At the end of its line, the mooring calls it back like a spring. */
  private hold(b: Body, h: number) {
    if (!b.mooring) return;
    const [x, z, length] = b.mooring,
      dx = b.x - x,
      dz = b.z - z,
      d = Math.hypot(dx, dz),
      over = d - length;
    if (over <= 0) return;
    b.vx -= (dx / d) * over * 2.2 * h;
    b.vz -= (dz / d) * over * 2.2 * h;
  }
  private move(b: Body, h: number) {
    const friction = Math.exp(-h * (0.42 + Math.hypot(b.vx, b.vz) * 1.6));
    b.vx *= friction;
    b.vz *= friction;
    b.turning *= Math.exp(-h * 0.75);
    b.x += b.vx * h;
    b.z += b.vz * h;
    b.angle += b.turning * h;
    b.shaken *= Math.exp(-h * 0.55);
    for (const [x, z] of this.outline(b)) {
      const p = { x, z };
      if (!this.banks(p, b.radius, b.draught)) continue;
      const dx = p.x - x,
        dz = p.z - z,
        d = Math.hypot(dx, dz) || 1e-6,
        nx = dx / d,
        nz = dz / d,
        into = b.vx * nx + b.vz * nz;
      b.x += dx;
      b.z += dz;
      if (into < 0) this.push(b, x, z, -into * 1.25 * nx, -into * 1.25 * nz);
    }
  }
  private collide(a: Body, b: Body) {
    if (Math.hypot(a.x - b.x, a.z - b.z) > a.axis + b.axis + a.radius + b.radius) return;
    const mass = a.mass + b.mass;
    for (const [ax, az] of this.outline(a))
      for (const [bx, bz] of this.outline(b)) {
        const dx = bx - ax,
          dz = bz - az,
          d = Math.hypot(dx, dz) || 1e-3,
          over = a.radius + b.radius - d;
        if (over <= 0) continue;
        const nx = dx / d,
          nz = dz / d,
          speed = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
        a.x -= (nx * over * b.mass) / mass;
        a.z -= (nz * over * b.mass) / mass;
        b.x += (nx * over * a.mass) / mass;
        b.z += (nz * over * a.mass) / mass;
        if (speed >= 0) continue;
        if (speed < -0.03) this.knock((ax + bx) / 2, (az + bz) / 2, -speed);
        const k = (-1.3 * speed) / mass;
        this.push(a, ax, az, -nx * k * b.mass, -nz * k * b.mass);
        this.push(b, bx, bz, nx * k * a.mass, nz * k * a.mass);
      }
  }
  /** Height on the waves, pitch and roll. */
  private pose(b: Body, t: number, dt: number) {
    const { v, q, turn } = this,
      p = b.phase,
      k = 1 + b.shaken * 2.4,
      w = t * (2.1 + 1.5 / (1 + b.mass)),
      [pitch, roll] = b.sway,
      y = this.level + b.height + (0.0035 * Math.sin(w * 0.83 + p) + 0.0025 * Math.sin(w * 1.37 + p * 2)) * k;
    turn.set(
      pitch * k * (0.6 * Math.sin(w * 0.71 + p * 3) + 0.4 * Math.sin(w * 1.21 + p)),
      b.angle,
      roll * k * (0.6 * Math.sin(w * 0.93 + p * 2) + 0.4 * Math.sin(w * 1.49 + p * 5)),
      'YXZ',
    );
    if (b.ball) {
      const d = v.set(b.vz, 0, -b.vx).length();
      if (d > 1e-5) b.spin.premultiply(q.setFromAxisAngle(v.divideScalar(d), ((d * dt) / b.ball) * 0.6)).normalize();
    }
    b.matrix.compose(v.set(b.x, y, b.z), q.setFromEuler(turn).multiply(b.spin), this.one);
    const speed = Math.hypot(b.vx, b.vz);
    if ((speed > 0.1 || b.shaken > 0.5) && t - b.rippled > 0.32) {
      b.rippled = t;
      this.ripple(b.x, b.z, Math.min(0.6, 0.12 + speed * 0.8 + b.shaken * 0.15));
    }
  }
  update(dt: number, t: number, wader: Wader) {
    const steps = Math.max(1, Math.ceil(dt / 0.02)),
      h = dt / steps,
      { bodies } = this;
    for (let s = 0; s < steps; s++) {
      for (const b of bodies) {
        this.drift(b, t, h);
        if (wader.inWater) this.flee(b, wader, h);
        this.hold(b, h);
        this.move(b, h);
      }
      bodies.forEach((a, i) => {
        for (const b of bodies.slice(i + 1)) this.collide(a, b);
      });
    }
    for (const b of bodies) this.pose(b, t, dt);
  }
}
