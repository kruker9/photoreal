import * as T from 'three';
import type { Instances } from '../level';
import { tinyVersion } from '../geometry/batches';

/**
 * Debris by the tens of thousands: at every move, only those in view are sent to the GPU, with a mesh chosen by their
 * size on screen. Sorted in 1.5 m cells, then from largest to smallest.
 */
const CASE = 1.5,
  THRESHOLD = [20, 5.5, 0.55],
  SHARDS = [24, 6.5, 2.1, 0.55],
  REF = 940; // radius in pixels above which each version is used, for an image about 1100 px high
type Cell = { x: number; y: number; z: number; r: number; a: number; n: number };
type Batch = {
  m: Float32Array;
  c: Float32Array;
  r: Float32Array;
  cells: Cell[];
  o: T.InstancedMesh[];
  threshold: number[];
};
export class Crowd {
  batches: Batch[] = [];
  p = new T.Vector3(1e9, 0, 0);
  f = new T.Vector3();
  n = 0;
  constructor(
    insts: Instances[],
    mat: (k: string) => T.Material,
    /** Flat cards (leaves): three versions instead of four. */
    maps: (k: string) => boolean,
    add: (o: T.InstancedMesh, mat: string) => void,
  ) {
    for (const it of insts) {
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
      const L: Batch = {
        m: new Float32Array(N * 16),
        c: new Float32Array(N * 3),
        r: new Float32Array(N),
        cells: [],
        o: [],
        threshold: it.threshold ?? (maps(it.mat) ? THRESHOLD : SHARDS),
      };
      let j = 0;
      for (const ids of cs.values()) {
        ids.sort((a, b) => rad(b) - rad(a));
        const q: Cell = { x: 0, y: 0, z: 0, r: 0, a: j, n: ids.length };
        for (const i of ids) {
          for (let k = 0; k < 16; k++) L.m[j * 16 + k] = it.m[i * 16 + k];
          for (let k = 0; k < 3; k++) L.c[j * 3 + k] = it.c[i * 3 + k];
          L.r[j] = rad(i);
          q.x += C[i * 3] / ids.length;
          q.y += C[i * 3 + 1] / ids.length;
          q.z += C[i * 3 + 2] / ids.length;
          j++;
        }
        for (const i of ids)
          q.r = Math.max(q.r, rad(i) + Math.hypot(C[i * 3] - q.x, C[i * 3 + 1] - q.y, C[i * 3 + 2] - q.z));
        L.cells.push(q);
      }
      for (const g of [it.geo, ...it.lod!, ...(L.threshold === SHARDS ? [tinyVersion(it.lod![1])] : [])]) {
        const o = new T.InstancedMesh(g, mat(it.mat), N);
        o.instanceMatrix.setUsage(T.DynamicDrawUsage);
        o.instanceColor = new T.InstancedBufferAttribute(new Float32Array(N * 3), 3).setUsage(T.DynamicDrawUsage);
        o.frustumCulled = false;
        o.count = 0;
        L.o.push(o);
        add(o, it.mat);
      }
      this.batches.push(L);
    }
  }
  /** halfAngle: half of the diagonal field of view, in radians. */
  update(cam: T.Camera, halfAngle: number, force = false) {
    const f = new T.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    if (!force && this.p.distanceToSquared(cam.position) < 0.09 && f.dot(this.f) > 0.9925) return;
    this.p.copy(cam.position);
    this.f.copy(f);
    const lim = halfAngle + 0.2;
    this.n = 0;
    for (const L of this.batches) {
      const c = L.o.map(() => 0);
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
        const dn = Math.max(0.05, d - e) / REF;
        let a = q.a;
        const end = q.a + q.n;
        for (let k = 0; k < L.o.length && a < end; k++) {
          const s = L.threshold[k] * dn;
          let lo = a,
            hi = end;
          while (lo < hi) {
            const m = (lo + hi) >> 1;
            if (L.r[m] > s) lo = m + 1;
            else hi = m;
          }
          if (lo > a) {
            const o = L.o[k];
            (o.instanceMatrix.array as Float32Array).set(L.m.subarray(a * 16, lo * 16), c[k] * 16);
            (o.instanceColor!.array as Float32Array).set(L.c.subarray(a * 3, lo * 3), c[k] * 3);
            c[k] += lo - a;
            a = lo;
          }
        }
      }
      L.o.forEach((o, k) => {
        o.count = c[k];
        this.n += c[k];
        if (!c[k]) return;
        for (const [t, w] of [
          [o.instanceMatrix, 16],
          [o.instanceColor!, 3],
        ] as [T.InstancedBufferAttribute, number][]) {
          t.clearUpdateRanges();
          t.addUpdateRange(0, c[k] * w);
          t.needsUpdate = true;
        }
      });
    }
  }
}
