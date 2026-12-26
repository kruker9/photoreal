import * as T from 'three';
import type { Instances } from '../level';

/** A piece placed n times, keeping only the copies whose radius lies between min and max (in metres). */
export type Pose = { geo: T.BufferGeometry; it: Instances; min?: number; max?: number };
/**
 * Hundreds of static pieces merged into a single mesh per zone: one draw call instead of a hundred. Used for shadows
 * and reflections. full: keeps what materials need (normal, texture, tint), otherwise the shape only. layers: the
 * vertex colour carries the scan layer (props).
 */
export function merge(poses: Pose[], cx: number, cz: number, full: boolean, layers = false): T.BufferGeometry[] {
  type Zone = { p: number[]; n: number[]; u: number[]; c: number[]; i: number[] };
  const zones = new Map<string, Zone>(),
    S = new T.Vector3();
  for (const { geo, it, min = 0, max = 1e9 } of poses) {
    const P = geo.attributes.position,
      N = geo.attributes.normal,
      U = geo.attributes.uv,
      C = layers ? geo.attributes.color : undefined,
      I = geo.index,
      n = I ? I.count : P.count,
      B = it.geo.boundingSphere!;
    const rank = new Int32Array(P.count).fill(-1),
      pts: number[] = [],
      tri = new Uint32Array(n);
    for (let k = 0; k < n; k++) {
      const v = I ? I.getX(k) : k;
      if (rank[v] < 0) {
        rank[v] = pts.length;
        pts.push(v);
      }
      tri[k] = rank[v];
    } // only the vertices used by this version
    for (let j = 0; j < it.m.length / 16; j++) {
      const m = it.m,
        o = j * 16,
        l = [0, 4, 8].map((q) => m[o + q] ** 2 + m[o + q + 1] ** 2 + m[o + q + 2] ** 2),
        r = Math.sqrt(l[0]) * B.radius;
      if (r < min || r >= max) continue;
      const tf = (v: T.Vector3, w: number) =>
        v.set(
          m[o] * v.x + m[o + 4] * v.y + m[o + 8] * v.z + m[o + 12] * w,
          m[o + 1] * v.x + m[o + 5] * v.y + m[o + 9] * v.z + m[o + 13] * w,
          m[o + 2] * v.x + m[o + 6] * v.y + m[o + 10] * v.z + m[o + 14] * w,
        );
      tf(S.copy(B.center), 1);
      const key = Math.floor(S.x / cx) + ',' + Math.floor(S.z / cz);
      let z = zones.get(key);
      if (!z) zones.set(key, (z = { p: [], n: [], u: [], c: [], i: [] }));
      const a = z.p.length / 3;
      for (let k = 0; k < n; k++) z.i.push(a + tri[k]);
      for (const v of pts) {
        tf(S.fromBufferAttribute(P, v), 1);
        z.p.push(S.x, S.y, S.z);
        if (!full) continue;
        tf(S.set(N.getX(v) / l[0], N.getY(v) / l[1], N.getZ(v) / l[2]), 0).normalize();
        z.n.push(S.x, S.y, S.z);
        z.u.push(U.getX(v), U.getY(v));
        for (let k = 0; k < 3; k++) z.c.push((C ? C.getComponent(v, k) : 1) * it.c[j * 3 + k]);
      }
    }
  }
  return [...zones.values()].map((z) => {
    const g = new T.BufferGeometry(),
      f = (k: string, a: number[], s: number) => g.setAttribute(k, new T.BufferAttribute(new Float32Array(a), s));
    f('position', z.p, 3);
    if (full) {
      f('normal', z.n, 3);
      f('uv', z.u, 2);
      f('color', z.c, 3);
    }
    g.setIndex(new T.BufferAttribute(new Uint32Array(z.i), 1));
    g.computeBoundingSphere();
    return g;
  });
}

/**
 * Last version of a shard, for when it covers only two pixels: a closed pyramid, just enough to hold its place and
 * tint.
 */
export function tinyVersion(g: T.BufferGeometry): T.BufferGeometry {
  const P = g.attributes.position,
    U = g.attributes.uv,
    C = g.attributes.color,
    I = g.index!,
    S = g.boundingSphere!,
    c = S.center,
    dir = [
      [0, 1, 0],
      [1, -0.35, 0],
      [-0.5, -0.35, 0.87],
      [-0.5, -0.35, -0.87],
    ];
  const ids = dir.map(([x, y, z]) => {
    let b = 0,
      m = -1e9;
    for (let k = 0; k < I.count; k++) {
      const v = I.getX(k),
        q = (P.getX(v) - c.x) * x + (P.getY(v) - c.y) * y + (P.getZ(v) - c.z) * z;
      if (q > m) {
        m = q;
        b = v;
      }
    }
    return b;
  });
  const p: number[] = [],
    n: number[] = [],
    u: number[] = [],
    col: number[] = [],
    v = new T.Vector3();
  for (const i of ids) {
    v.fromBufferAttribute(P, i).sub(c).multiplyScalar(1.18);
    p.push(v.x + c.x, v.y + c.y, v.z + c.z);
    v.y += S.radius * 0.25 * Math.sign(v.y || 1);
    v.normalize();
    n.push(v.x, v.y, v.z);
    u.push(U.getX(i), U.getY(i));
    for (let k = 0; k < 3; k++) col.push(C ? C.getComponent(i, k) : 1);
  }
  const o = new T.BufferGeometry();
  o.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  o.setAttribute('normal', new T.Float32BufferAttribute(n, 3));
  o.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
  o.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  o.setIndex([0, 2, 1, 0, 3, 2, 0, 1, 3, 1, 2, 3]);
  o.boundingSphere = S.clone();
  return o;
}

/**
 * Splits a large geometry into zones: the GPU only processes those in view. Vertices shared by several triangles are
 * kept once.
 */
export function splitByZone(g: T.BufferGeometry, cx: number, cz: number, min = 3000): T.BufferGeometry[] {
  const P = g.attributes.position.array as Float32Array,
    n = P.length / 9;
  if (g.index || n < min) return [g];
  const names = Object.keys(g.attributes),
    src = names.map((k) => {
      const a = g.attributes[k] as T.BufferAttribute;
      return {
        k,
        s: a.itemSize,
        a: a.array as any,
        norm: a.normalized,
        b: new Uint32Array(
          (a.array as Float32Array).buffer,
          (a.array as Float32Array).byteOffset,
          a.array instanceof Float32Array ? a.array.length : 0,
        ),
      };
    });
  if (src.some((q) => !(q.a instanceof Float32Array))) return [g];
  const zones = new Map<number, number[]>();
  for (let t = 0; t < n; t++) {
    const o = t * 9,
      k =
        Math.floor((P[o] + P[o + 3] + P[o + 6]) / 3 / cx + 512) * 1024 +
        Math.floor((P[o + 2] + P[o + 5] + P[o + 8]) / 3 / cz + 512);
    let z = zones.get(k);
    if (!z) zones.set(k, (z = []));
    z.push(t);
  }
  if (zones.size === 1) return [g];
  return [...zones.values()].map((ts) => {
    const nv = ts.length * 3,
      size = 1 << Math.ceil(Math.log2(nv * 1.6)),
      table = new Int32Array(size).fill(-1),
      taken = new Uint32Array(nv),
      idx = new Uint32Array(nv);
    let m = 0,
      w = 0;
    for (const t of ts)
      for (let c = 0; c < 3; c++) {
        const v = t * 3 + c;
        let h = 2166136261;
        for (const q of src) for (let k = 0; k < q.s; k++) h = Math.imul(h ^ q.b[v * q.s + k], 16777619) ^ (h >>> 13);
        let j = (h >>> 0) & (size - 1);
        for (; ; j = (j + 1) & (size - 1)) {
          const e = table[j];
          if (e < 0) {
            table[j] = m;
            taken[m] = v;
            idx[w++] = m++;
            break;
          }
          const u = taken[e];
          let same = true;
          for (const q of src) {
            for (let k = 0; k < q.s; k++)
              if (q.b[u * q.s + k] !== q.b[v * q.s + k]) {
                same = false;
                break;
              }
            if (!same) break;
          }
          if (same) {
            idx[w++] = e;
            break;
          }
        }
      }
    const o = new T.BufferGeometry();
    for (const q of src) {
      const d = new Float32Array(m * q.s);
      for (let i = 0; i < m; i++) for (let k = 0; k < q.s; k++) d[i * q.s + k] = q.a[taken[i] * q.s + k];
      o.setAttribute(q.k, new T.BufferAttribute(d, q.s, q.norm));
    }
    o.setIndex(new T.BufferAttribute(m < 65536 ? new Uint16Array(idx) : idx, 1));
    o.computeBoundingSphere();
    return o;
  });
}
