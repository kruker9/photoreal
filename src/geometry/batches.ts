import * as T from 'three';
import type { Instances } from '../level';

/** Place of a shape in a joined geometry: first index, number of indices. */
export type Range = { start: number; count: number };
/** Several shapes end to end, with the place of each. Compact formats are kept when every shape has the same one. */
export function join(shapes: T.BufferGeometry[]): { geometry: T.BufferGeometry; ranges: Range[] } {
  const points = shapes.map((g) => g.attributes.position.count),
    total = points.reduce((a, b) => a + b, 0),
    corners = shapes.map((g, i) => g.index?.count ?? points[i]),
    geometry = new T.BufferGeometry(),
    ranges: Range[] = [];
  for (const [name, size, blank] of [
    ['position', 3, 0],
    ['normal', 3, 0],
    ['uv', 2, 0],
    ['color', 3, 1],
  ] as const) {
    const all = shapes.map((g) => g.attributes[name] as T.BufferAttribute | undefined),
      first = all.find((a) => a);
    if (!first) continue;
    const same = all.every(
      (a) =>
        a &&
        a.array.constructor === first.array.constructor &&
        a.itemSize === first.itemSize &&
        a.normalized === first.normalized,
    );
    let w = 0;
    if (same) {
      const d = new (first.array.constructor as Float32ArrayConstructor)(total * first.itemSize);
      for (const a of all) {
        d.set(a!.array, w);
        w += a!.array.length;
      }
      geometry.setAttribute(name, new T.BufferAttribute(d, first.itemSize, first.normalized));
      continue;
    }
    // directions fit in two bytes per axis; the rest goes back to floats
    const short = name === 'normal',
      step = short ? 4 : size,
      d = short ? new Int16Array(total * 4) : new Float32Array(total * size);
    all.forEach((a, i) => {
      for (let v = 0; v < points[i]; v++, w += step)
        for (let k = 0; k < size; k++) {
          const x = a ? a.getComponent(v, k) : blank;
          d[w + k] = short ? Math.round(Math.max(-1, Math.min(1, x)) * 32767) : x;
        }
    });
    geometry.setAttribute(name, new T.BufferAttribute(d, step, short));
  }
  const index = new (total < 65536 ? Uint16Array : Uint32Array)(corners.reduce((a, b) => a + b, 0));
  let start = 0,
    v = 0;
  shapes.forEach((g, i) => {
    const from = g.index?.array;
    for (let k = 0; k < corners[i]; k++) index[start + k] = v + (from ? from[k] : k);
    ranges.push({ start, count: corners[i] });
    start += corners[i];
    v += points[i];
  });
  geometry.setIndex(new T.BufferAttribute(index, 1));
  return { geometry, ranges };
}

/** A piece placed n times, keeping only the copies whose radius lies between min and max (in metres). */
export type Pose = { geo: T.BufferGeometry; it: Instances; min?: number; max?: number };
/**
 * Hundreds of static pieces merged into a single mesh per zone: one draw call instead of a hundred. Used for shadows
 * and reflections. full: keeps what materials need (normal, texture, tint), otherwise the shape only. layers: the
 * vertex colour carries the scan layer (props).
 */
export function merge(poses: Pose[], cx: number, cz: number, full: boolean, layers = false): T.BufferGeometry[] {
  type Zone = {
    points: number;
    corners: number;
    p: Float32Array;
    n: Float32Array;
    u: Float32Array;
    c: Float32Array;
    i: Uint32Array;
  };
  type Part = { it: Instances; geo: T.BufferGeometry; pts: number[]; tri: Uint32Array; kept: number[]; zones: Zone[] };
  const zones = new Map<string, Zone>(),
    parts: Part[] = [];
  // first the sizes, then the vertices straight into their arrays: lists that grow took a second for a large level
  for (const { geo, it, min = 0, max = 1e9 } of poses) {
    const P = geo.attributes.position,
      I = geo.index,
      n = I ? I.count : P.count,
      { radius, center: C } = it.geo.boundingSphere!,
      rank = new Int32Array(P.count).fill(-1),
      part: Part = { it, geo, pts: [], tri: new Uint32Array(n), kept: [], zones: [] };
    for (let k = 0; k < n; k++) {
      const v = I ? I.getX(k) : k;
      if (rank[v] < 0) {
        rank[v] = part.pts.length;
        part.pts.push(v);
      }
      part.tri[k] = rank[v];
    } // only the vertices used by this version
    const { m } = it;
    for (let o = 0; o < m.length; o += 16) {
      const r = Math.sqrt(m[o] ** 2 + m[o + 1] ** 2 + m[o + 2] ** 2) * radius;
      if (r < min || r >= max) continue;
      const x = m[o] * C.x + m[o + 4] * C.y + m[o + 8] * C.z + m[o + 12],
        z = m[o + 2] * C.x + m[o + 6] * C.y + m[o + 10] * C.z + m[o + 14],
        key = Math.floor(x / cx) + ',' + Math.floor(z / cz);
      let to = zones.get(key);
      if (!to) zones.set(key, (to = { points: 0, corners: 0 } as Zone));
      to.points += part.pts.length;
      to.corners += n;
      part.kept.push(o);
      part.zones.push(to);
    }
    parts.push(part);
  }
  for (const z of zones.values()) {
    const list = (k: number) => new Float32Array(full ? z.points * k : 0);
    Object.assign(z, {
      p: new Float32Array(z.points * 3),
      n: list(3),
      u: list(2),
      c: list(3),
      i: new Uint32Array(z.corners),
    });
    z.points = z.corners = 0;
  }
  for (const { it, geo, pts, tri, kept, zones: to } of parts) {
    const read = (k: string, size: number) => {
        const a = geo.attributes[k],
          out = new Float64Array(pts.length * size);
        for (let i = 0; i < pts.length; i++)
          for (let j = 0; j < size; j++) out[i * size + j] = a.getComponent(pts[i], j);
        return out;
      },
      P = read('position', 3),
      N = full ? read('normal', 3) : null,
      U = full ? read('uv', 2) : null,
      C = full && layers && geo.attributes.color ? read('color', 3) : null,
      { m, c: tint } = it;
    kept.forEach((o, w) => {
      const z = to[w],
        { points: a, corners } = z,
        l0 = m[o] ** 2 + m[o + 1] ** 2 + m[o + 2] ** 2,
        l1 = m[o + 4] ** 2 + m[o + 5] ** 2 + m[o + 6] ** 2,
        l2 = m[o + 8] ** 2 + m[o + 9] ** 2 + m[o + 10] ** 2,
        j = (o / 16) * 3;
      for (let k = 0; k < tri.length; k++) z.i[corners + k] = a + tri[k];
      for (let v = 0; v < pts.length; v++) {
        const at = (a + v) * 3,
          x = P[v * 3],
          y = P[v * 3 + 1],
          t = P[v * 3 + 2];
        z.p[at] = m[o] * x + m[o + 4] * y + m[o + 8] * t + m[o + 12];
        z.p[at + 1] = m[o + 1] * x + m[o + 5] * y + m[o + 9] * t + m[o + 13];
        z.p[at + 2] = m[o + 2] * x + m[o + 6] * y + m[o + 10] * t + m[o + 14];
        if (!N || !U) continue;
        const nx = N[v * 3] / l0,
          ny = N[v * 3 + 1] / l1,
          nz = N[v * 3 + 2] / l2,
          X = m[o] * nx + m[o + 4] * ny + m[o + 8] * nz,
          Y = m[o + 1] * nx + m[o + 5] * ny + m[o + 9] * nz,
          Z = m[o + 2] * nx + m[o + 6] * ny + m[o + 10] * nz,
          f = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1);
        z.n[at] = X * f;
        z.n[at + 1] = Y * f;
        z.n[at + 2] = Z * f;
        z.u[(a + v) * 2] = U[v * 2];
        z.u[(a + v) * 2 + 1] = U[v * 2 + 1];
        for (let k = 0; k < 3; k++) z.c[at + k] = (C ? C[v * 3 + k] : 1) * tint[j + k];
      }
      z.points += pts.length;
      z.corners += tri.length;
    });
  }
  return [...zones.values()].map((z) => {
    const g = new T.BufferGeometry(),
      f = (k: string, a: Float32Array, s: number) => g.setAttribute(k, new T.BufferAttribute(a, s));
    f('position', z.p, 3);
    if (full) {
      f('normal', z.n, 3);
      f('uv', z.u, 2);
      f('color', z.c, 3);
    }
    g.setIndex(new T.BufferAttribute(z.i, 1));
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
