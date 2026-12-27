import * as T from 'three';
import { download } from '../files';
import type { V3 } from '../level';
import { mat4 } from './builder';

/** Scanned pieces: a pack of light meshes, each with its two lighter versions. */
export type Piece = { n: string; mask: number; mean: V3; size: V3; geo: T.BufferGeometry };
export type Pieces = Map<string, Piece>;
export async function loadPieces(url: string, out: Pieces = new Map()): Promise<Pieces> {
  const d = await download(url),
    n = new DataView(d).getUint32(0, true),
    h = JSON.parse(new TextDecoder().decode(new Uint8Array(d, 4, n))),
    o = 4 + n;
  for (const e of h.obj) {
    const orig = e.n.includes('~') ? h.obj.find((q: any) => q.n === e.n.split('~')[0]) : null; // lighter version sharing the vertices of the original
    if (orig && orig.p[0] === e.p[0]) {
      const b = out.get(orig.n)!,
        g = new T.BufferGeometry();
      for (const k in b.geo.attributes) g.setAttribute(k, b.geo.attributes[k]);
      g.setIndex(new T.BufferAttribute(new Uint32Array(d, o + e.i[0], e.i[1]), 1));
      g.boundingSphere = b.geo.boundingSphere;
      out.set(e.n, { ...b, n: e.n, geo: g });
      continue;
    }
    const g = new T.BufferGeometry(),
      N = new Int16Array(d, o + e.m[0], e.m[1]),
      U = new Uint16Array(d, o + e.u[0], e.u[1]),
      Ly = new Uint8Array(d, o + e.l[0], e.l[1]),
      c = Ly.length;
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(d, o + e.p[0], e.p[1]), 3));
    g.setAttribute('normal', new T.BufferAttribute(N, 4, true));
    if (e.mask === 2) {
      const u = new Float32Array(c * 2);
      for (let i = 0; i < c; i++) {
        u[i * 2] = U[i * 2] / 65535 - 0.5 + (Ly[i] ? 8 : 0);
        u[i * 2 + 1] = U[i * 2 + 1] / 65535 - 0.5;
      }
      g.setAttribute('uv', new T.BufferAttribute(u, 2));
    } else {
      g.setAttribute('uv', new T.BufferAttribute(U, 2, true));
      const col = new Float32Array(c * 3).fill(1);
      for (let i = 0; i < c; i++) col[i * 3] = Ly[i];
      g.setAttribute('color', new T.BufferAttribute(col, 3));
    }
    g.setIndex(new T.BufferAttribute(new Uint32Array(d, o + e.i[0], e.i[1]), 1));
    g.computeBoundingSphere();
    out.set(e.n, { n: e.n, mask: e.mask, mean: e.mean, size: e.size, geo: g });
  }
  return out;
}

export type PutOpts = {
  /** Tilt, in radians. */
  rx?: number;
  rz?: number;
  /** Scale. */
  s?: number;
  /** Dust settled on it, 0 to 1: 0.5 by default. */
  d?: number;
  /** Tint, 1 for the colour of the scan. */
  k?: number;
  /** The height given is that of its origin: hung from a nail rather than laid down. */
  raw?: boolean;
  /** How deep it sinks into the floor, in metres. */
  sink?: number;
  /** Stops the player: by default if it is taller than 24 cm and is no plant. */
  hit?: boolean;
};
/** Placing pieces: each object is lowered until it touches the given floor, whatever its tilt. */
export class Stock {
  m = new Map<string, { m: number[]; c: number[] }>();
  constructor(
    public P: Pieces,
    public collide: (a: V3, b: V3) => void = () => {},
    public R: () => number = Math.random,
  ) {}
  /** d: settled dust (0 to 1), k: tint (1 = colour of the scan). Returns the height of its top. */
  put(n: string, x: number, y: number, z: number, ry = 0, o: PutOpts = {}): number {
    const p = this.P.get(n);
    if (!p) throw new Error('unknown piece: ' + n);
    const M = mat4([0, 0, 0], [o.rx ?? 0, ry, o.rz ?? 0], o.s ?? 1),
      e = M.elements,
      A = p.geo.attributes.position.array,
      a = [1e9, 1e9, 1e9],
      b = [-1e9, -1e9, -1e9];
    for (let i = 0; i < A.length; i += 3)
      for (let j = 0; j < 3; j++) {
        const v = e[j] * A[i] + e[4 + j] * A[i + 1] + e[8 + j] * A[i + 2];
        if (v < a[j]) a[j] = v;
        if (v > b[j]) b[j] = v;
      }
    const dy = o.raw ? y : y - a[1] - (o.sink ?? 0.004);
    e[12] = x;
    e[13] = dy;
    e[14] = z;
    let q = this.m.get(n);
    if (!q) this.m.set(n, (q = { m: [], c: [] }));
    q.m.push(...e);
    q.c.push(1, o.d ?? 0.5, o.k ?? 1);
    if (o.hit ?? (b[1] - a[1] > 0.24 && !p.mask))
      this.collide([x + a[0], dy + a[1], z + a[2]], [x + b[0], dy + b[1], z + b[2]]);
    return dy + b[1];
  }
  /** Cloth simulated in place: already in level coordinates. */
  world(n: string, d = 0.35) {
    if (!this.P.has(n)) throw new Error('unknown piece: ' + n);
    this.m.set(n, { m: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], c: [1, d, 1] });
  }
  build() {
    return [...this.m].map(([n, q]) => {
      const p = this.P.get(n)!,
        big = Math.max(...p.size),
        lod = [1, 2].map((k) => this.P.get(`${n}~${k}`)?.geo ?? p.geo);
      return {
        geo: p.geo,
        mat: p.mask ? 'plant' : 'prop',
        m: q.m,
        c: q.c,
        shadow: big > 0.06,
        bake: false,
        mean: p.mean,
        lod,
        threshold: [85, 30, 1.4],
      };
    });
  }
}
