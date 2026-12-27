import * as T from 'three';
import type { Player } from './player';

/** One stop of a guided tour. What is left out keeps its value: no place, the player stays there; no hour, time stops. */
export interface TourStep {
  /** Where to walk, x and z, and how fast in metres per second: 1.2 by default. */
  to?: readonly [number, number];
  pace?: number;
  /** Where to look: yaw, pitch. */
  look?: readonly [number, number];
  /** Pause once there, in seconds. */
  wait?: number;
  /** Hour reached at the end of the step: time runs faster until then. */
  hour?: number;
  flashlight?: boolean;
  /** Change of shot: the step begins somewhere else. Place, x and z, then yaw and pitch. */
  cut?: readonly [number, number, number, number];
  /** Called as the step begins, after the cut: open a door, show a title. */
  begin?(): void;
}
/** What the tour drives besides the player. */
interface Host {
  hour: number;
  timeScale: number;
  light(on: boolean): void;
  /** The image starts afresh after a cut. */
  cut(): void;
  /** Darkens the page before a cut, brings it back after. */
  fade?(dark: boolean): void;
}
/** Black between two shots, in seconds: a little more than the fade itself. */
const BLACK = 1.25;

const turn = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** Drives the player as if they were walking: footsteps, body, water and floating things answer as they do in play. */
export class Tour {
  private k = -1;
  private there = false;
  /** Seconds left: of pause, then of the whole step. */
  private pause = 0;
  private left = 0;
  private stuck = 0;
  private black = 0;
  private v = new T.Vector2();
  private turning = new T.Vector2();
  private look: readonly [number, number];
  private before = new T.Vector2();
  constructor(
    private player: Player,
    private steps: readonly TourStep[],
    private host: Host,
    /** done: false if the tour was interrupted. */
    private over: (done: boolean) => void,
  ) {
    this.look = player.heading;
    this.next();
  }
  private next() {
    const s = this.steps[++this.k],
      p = this.player.pos;
    if (!s) return this.stop(true);
    const [x, z] = s.cut ?? [p.x, p.z];
    this.black = s.cut && this.host.fade ? BLACK : 0;
    this.there = !s.to;
    this.pause = s.wait ?? 0;
    this.left = (s.to ? Math.hypot(s.to[0] - x, s.to[1] - z) / (s.pace ?? 1.2) : 0) + this.pause + this.black;
    this.stuck = 0;
    this.look = s.look ?? this.look;
    if (this.black) this.host.fade!(true);
    else this.shoot(s);
  }
  /** The step begins, from its own place if it has one. */
  private shoot(s: TourStep) {
    const { player, host } = this;
    if (s.cut) {
      const [x, z, yaw, pitch] = s.cut;
      player.pos.set(x, player.pos.y, z);
      player.vel.set(0, 0, 0);
      player.setLook(yaw, pitch);
      player.autoMove?.set(0, 0, 0);
      this.v.set(0, 0);
      this.turning.set(0, 0);
      host.cut();
    }
    if (s.flashlight !== undefined) host.light(s.flashlight);
    s.begin?.();
  }
  stop(done = false) {
    this.k = this.steps.length;
    this.player.autoMove = null;
    this.host.timeScale = 0;
    if (this.black > 0) this.host.fade!(false);
    this.over(done);
  }
  tick(seconds: number) {
    const s = this.steps[this.k],
      { player, host, v, turning } = this,
      p = player.pos,
      dt = Math.min(seconds, 0.05);
    if (!s) return;
    this.left -= dt;
    // the hour is reached just as the step ends
    host.timeScale = s.hour === undefined ? 0 : Math.max(0, ((s.hour - host.hour) * 3600) / Math.max(0.4, this.left));
    if (this.black > 0) {
      if ((this.black -= dt) > 0) return;
      this.shoot(s);
      host.fade!(false);
    }
    // damped spring: a head that turns, not a mouse
    const [yaw, pitch] = player.heading,
      w = 1.25;
    turning.x += (turn(this.look[0] - yaw) * w * w - 2 * w * turning.x) * dt;
    turning.y += ((this.look[1] - pitch) * w * w - 2 * w * turning.y) * dt;
    player.aim(yaw + turning.x * dt, pitch + turning.y * dt);
    let x = 0,
      z = 0;
    if (!this.there && s.to) {
      x = s.to[0] - p.x;
      z = s.to[1] - p.z;
      const d = Math.hypot(x, z),
        // no pause: walks on towards the next place without slowing down
        through = !s.wait && !!this.steps[this.k + 1]?.to,
        pace = (s.pace ?? 1.2) * (through ? 1 : Math.min(1, 0.25 + d * 0.9));
      this.stuck = Math.hypot(p.x - this.before.x, p.z - this.before.y) < 0.1 * dt ? this.stuck + dt : 0;
      this.before.set(p.x, p.z);
      // held up for more than two seconds: on to what follows
      this.there = d < (through ? 0.45 : 0.12) || this.stuck > 2.5;
      const go = this.there ? 0 : pace / d;
      x *= go;
      z *= go;
    }
    const e = 1 - Math.exp(-dt * 3.2);
    v.x += (x - v.x) * e;
    v.y += (z - v.y) * e;
    (player.autoMove ??= player.vel.clone()).set(v.x, 0, v.y);
    if (this.there && (this.pause -= dt) <= 0) this.next();
  }
}
