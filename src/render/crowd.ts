import * as T from 'three';
import type { Instances } from '../level';
import { tinyVersion } from '../geometry/batches';
import { Copies, type Batching } from './batching';

/**
 * Debris by the tens of thousands: at every move, only those in view are listed for the GPU, with a mesh chosen by
 * their size on screen. Sorted in 1.5 m cells, then from largest to smallest. Every kind of one material leaves in the
 * same draw call.
 */
const CASE = 1.5,
  THRESHOLD = [20, 5.5, 0.55],
  SHARDS = [24, 6.5, 2.1, 0.55],
  REF = 940; // radius in pixels above which each version is used, for an image about 1100 px high
type Cell = { x: number; y: number; z: number; r: number; a: number; n: number };
/** One kind of object. */
type Kind = {
  /** Rank of its first copy, and of the first of its versions. */
  first: number;
  shape: number;
  /** Radius of each copy, then those kept for each version: pairs of ranks, first and last. */
  r: Float32Array;
  cells: Cell[];
  threshold: number[];
  kept: number[][];
  active?: Instances['active'];
};
export class Crowd {
  batches: { copies: Copies; kinds: Kind[] }[] = [];
  p = new T.Vector3(1e9, 0, 0);
  f = new T.Vector3();
  n = 0;
  private sharpness = 1;
  /** What the level says of the objects it can leave out, at the last update. */
  private active = new Map<NonNullable<Instances['active']>, boolean>();
  constructor(
    batching: Batching,
    insts: Instances[],
    mat: (k: string) => T.Material,
    /** Flat cards (leaves): three versions instead of four. */
    maps: (k: string) => boolean,
    add: (o: Copies, mat: string) => void,
  ) {
    for (const { active } of insts) if (active) this.active.set(active, false);
    const byMaterial = new Map<string, Instances[]>();
    for (const it of insts) byMaterial.set(it.mat, [...(byMaterial.get(it.mat) ?? []), it]);
    for (const [name, its] of byMaterial) {
      const total = its.reduce((s, it) => s + it.m.length / 16, 0),
        matrices = new Float32Array(total * 16),
        tints = new Float32Array(total * 3),
        kinds: Kind[] = [],
        shapes: T.BufferGeometry[] = [];
      let j = 0;
      for (const it of its) {
        const N = it.m.length / 16,
          B = it.geo.boundingSphere!,
          R0 = B.radius,
          cs = new Map<string, number[]>(),
          rad = (i: number) => Math.hypot(it.m[i * 16], it.m[i * 16 + 1], it.m[i * 16 + 2]) * R0;
        const C = new Float32Array(N * 3),
          c0 = B.center.toArray();
        for (let i = 0; i < N; i++)
          for (let a = 0; a < 3; a++)
            C[i * 3 + a] =
              it.m[i * 16 + a] * c0[0] +
              it.m[i * 16 + 4 + a] * c0[1] +
              it.m[i * 16 + 8 + a] * c0[2] +
              it.m[i * 16 + 12 + a]; // true centres: a cloth is described in level coordinates
        for (let i = 0; i < N; i++) {
          const k = Math.floor(C[i * 3] / CASE) + ',' + Math.floor(C[i * 3 + 2] / CASE);
          let a = cs.get(k);
          if (!a) cs.set(k, (a = []));
          a.push(i);
        }
        const threshold = it.threshold ?? (maps(name) ? THRESHOLD : SHARDS),
          first = j,
          L: Kind = {
            first,
            shape: shapes.length,
            r: new Float32Array(N),
            cells: [],
            threshold,
            kept: [],
            active: it.active,
          };
        for (const ids of cs.values()) {
          ids.sort((a, b) => rad(b) - rad(a));
          const q: Cell = { x: 0, y: 0, z: 0, r: 0, a: j - first, n: ids.length };
          for (const i of ids) {
            for (let k = 0; k < 16; k++) matrices[j * 16 + k] = it.m[i * 16 + k];
            for (let k = 0; k < 3; k++) tints[j * 3 + k] = it.c[i * 3 + k];
            L.r[j - first] = rad(i);
            q.x += C[i * 3] / ids.length;
            q.y += C[i * 3 + 1] / ids.length;
            q.z += C[i * 3 + 2] / ids.length;
            j++;
          }
          for (const i of ids)
            q.r = Math.max(q.r, rad(i) + Math.hypot(C[i * 3] - q.x, C[i * 3 + 1] - q.y, C[i * 3 + 2] - q.z));
          L.cells.push(q);
        }
        const versions = [it.geo, ...it.lod!, ...(threshold === SHARDS ? [tinyVersion(it.lod![1])] : [])];
        shapes.push(...versions);
        L.kept = versions.map(() => []);
        kinds.push(L);
      }
      const copies = new Copies(batching, shapes, mat(name), matrices, tints, shapes.length);
      this.batches.push({ copies, kinds });
      add(copies, name);
    }
  }
  /** halfAngle: half of the diagonal field of view, in radians. sharpness: full versions hold that much farther. */
  update(cam: T.Camera, halfAngle: number, sharpness = 1, force = false) {
    const f = new T.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    let same =
      !force && sharpness === this.sharpness && this.p.distanceToSquared(cam.position) < 0.09 && f.dot(this.f) > 0.9925;
    for (const [active, before] of this.active) {
      const now = active(cam.position);
      if (now !== before) same = false;
      this.active.set(active, now);
    }
    if (same) return;
    this.p.copy(cam.position);
    this.f.copy(f);
    this.sharpness = sharpness;
    const lim = halfAngle + 0.2;
    this.n = 0;
    for (const { copies, kinds } of this.batches) {
      const { picks } = copies;
      let pieces = 0,
        w = copies.lists;
      for (const L of kinds) {
        for (const l of L.kept) l.length = 0;
        if (L.active && !this.active.get(L.active)) continue;
        for (const q of L.cells) {
          const dx = q.x - this.p.x,
            dy = q.y - this.p.y,
            dz = q.z - this.p.z,
            d = Math.hypot(dx, dy, dz),
            e = q.r + 0.1;
          if (
            d > e * 1.6 &&
            Math.acos(Math.min(1, (dx * f.x + dy * f.y + dz * f.z) / d)) > lim + Math.asin(Math.min(1, e / d))
          )
            continue;
          const dn = Math.max(0.05, d - e) / (REF * sharpness);
          let a = q.a;
          const end = q.a + q.n;
          for (let k = 0; k < L.kept.length && a < end; k++) {
            const s = L.threshold[k] * dn;
            let lo = a,
              hi = end;
            while (lo < hi) {
              const m = (lo + hi) >> 1;
              if (L.r[m] > s) lo = m + 1;
              else hi = m;
            }
            if (lo > a) {
              L.kept[k].push(a, lo);
              a = lo;
            }
          }
        }
        L.kept.forEach((l, k) => {
          if (!l.length) return;
          const first = w;
          for (let i = 0; i < l.length; i += 2) for (let j = l[i]; j < l[i + 1]; j++) picks[w++] = L.first + j;
          copies.piece(pieces++, L.shape + k, first, w - first);
        });
      }
      copies.n = pieces;
      this.n += w - copies.lists;
      if (pieces) copies.send();
    }
  }
}
