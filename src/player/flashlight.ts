import * as T from 'three';
import type { Level, Uniforms } from '../level';
import type { Stage } from '../render/stage';
import type { Shadows } from '../render/shadows';
import type { Player } from './player';

/** What holds the flashlight: the character's hand, or the camera. */
export interface Carrier {
  lampPos: T.Vector3;
  lampDir: T.Vector3;
  /** Raised: it can light up. */
  up: boolean;
}

/** Flashlight: sharp shadows, and a soft bounce where the beam lands. */
export class Flashlight {
  lit = false;
  /** Current brightness, 0 to 1. */
  k = 0;
  private dir = new T.Vector3(0, 0, -1);
  private target = new T.Vector3();
  private normal = new T.Vector3();
  private pending = 0;
  constructor(
    private G: Uniforms,
    private player: Player,
    private wall: Level['wall'],
  ) {}
  /** Turns on or off without a transition. */
  force(b: boolean) {
    this.lit = b;
    this.k = b ? 1 : 0;
  }
  image(dt: number, carrier: Carrier, shadows: Shadows, stage: Stage, outside = 0) {
    const { G } = this;
    this.k += ((this.lit && carrier.up ? 1 : 0) - this.k) * (1 - Math.exp(-dt * 38));
    const o = carrier.lampPos,
      d = this.dir.copy(carrier.lampDir),
      k = this.k < 0.01 ? 0 : this.k;
    G.uTorchPos.value.copy(o);
    G.uTorchDir.value.copy(d);
    // as strong as a good flashlight beside the sun; the moon of a game is far too bright, and the lamp follows it, more
    // so under the open sky, where the eye settles on the moonlit landscape
    const w = k * (6 + 19 * G.uNight.value * (1 + 2.4 * outside));
    G.uTorchCol.value.set(w, 0.984 * w, 0.936 * w);
    if (!k) {
      G.uBounceCol.value.set(0, 0, 0);
      return;
    }
    shadows.flashlight(stage, o, d);
    if ((this.pending -= dt) < 0) {
      this.pending = 0.03;
      this.target.copy(o).addScaledVector(d, Math.max(0.25, this.hit(o, d) - 0.05));
      const f = 0.03 * w;
      G.uBounceCol.value.set(f * 0.95, f * 0.88, f * 0.74);
      G.uBounceN.value.lerp(this.normal, 0.5).normalize();
    }
    G.uBouncePos.value.lerp(this.target, 1 - Math.exp(-dt * 16));
  }
  /**
   * Distance to the nearest lit point, marching against the floor, the level's walls and the collision boxes; and its
   * normal.
   */
  private hit(o: T.Vector3, d: T.Vector3) {
    const n = this.normal.set(0, 1, 0),
      pl = this.player;
    let t = 0.3;
    for (; t < 22; t += 0.08) {
      const x = o.x + d.x * t,
        y = o.y + d.y * t,
        z = o.z + d.z * t;
      if (y < pl.ground(x, z, y - 0.4) || this.wall?.(x, y, z, n)) break;
      const b = [...pl.near(x, z, 0.01)].find(
        ({ min, max }) => x > min[0] && x < max[0] && y > min[1] && y < max[1] && z > min[2] && z < max[2],
      );
      if (!b) continue;
      // face crossed: the one whose penetration depth matches the step
      let m = 1e9;
      [x, y, z].forEach((q, i) => {
        const c = d.getComponent(i);
        if (Math.abs(c) < 1e-4) return;
        const e = Math.abs((q - (c > 0 ? b.min[i] : b.max[i])) / c);
        if (e < m) {
          m = e;
          n.set(0, 0, 0).setComponent(i, c > 0 ? -1 : 1);
        }
      });
      break;
    }
    return t;
  }
}
