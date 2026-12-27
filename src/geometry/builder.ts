import * as T from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { V3 } from '../level';
import { vnoise } from './random';

/** Smooth normals on curves, sharp edges kept beyond the given angle: no visible facet on an arch or a column. */
export const smooth = (g: T.BufferGeometry, deg = 26) => toCreasedNormals(g, (deg * Math.PI) / 180);

export type AddOpts = {
  m?: T.Matrix4;
  c?: V3;
  uv?: 'box' | 'local' | 'keep';
  uo?: [number, number];
  us?: number;
  jitter?: number;
};

export function mat4(p: V3, r: V3 = [0, 0, 0], s: V3 | number = 1) {
  const sc = typeof s === 'number' ? new T.Vector3(s, s, s) : new T.Vector3(...s);
  return new T.Matrix4().compose(
    new T.Vector3(...p),
    new T.Quaternion().setFromEuler(new T.Euler(r[0], r[1], r[2], 'YXZ')),
    sc,
  );
}

const bas = (a: number[]) => a.map((y) => 1 - y).reverse(),
  list = (a: number, p: number, n: number) => Array.from({ length: n + 1 }, (_, k) => a + p * k);
/**
 * Planks measured on the wood scans: side of the scan in metres, grain horizontal or not, plank edges. A level adds
 * its own wood materials: WOOD_TILES.floorboards = WOOD_TILES.old_wood.
 */
export const WOOD_TILES: Record<string, { s: number; layer?: boolean; b: number[] }> = {
  grey_wood: { s: 1.5, b: [0, 0.1992, 0.3984, 0.5996, 0.7998, 1] },
  old_wood: { s: 2, b: [0.0205, 0.1631, 0.3135, 0.4561, 0.5967, 0.7393, 0.8779, 1.0205] },
  brown_planks: { s: 1.8, layer: true, b: bas(list(0.0391, 0.07692, 13)) },
  mixed_planks: {
    s: 1.4,
    b: [-0.0127, 0.118, 0.226, 0.339, 0.4326, 0.5146, 0.603, 0.684, 0.7495, 0.836, 0.9121, 0.9873],
  },
  blue_clapboard: { s: 1, layer: true, b: bas([0.1104, 0.2793, 0.4473, 0.6123, 0.7754, 0.9404, 1.1104]) },
  painted_planks: { s: 1.1, b: [0, 0.25, 0.5, 0.75, 1] },
};

type Bucket = { pos: number[]; nor: number[]; uv: number[]; col: number[] };
const A = new T.Vector3(),
  Bv = new T.Vector3(),
  C = new T.Vector3(),
  N = new T.Vector3();

/** Accumulates static geometry per material, with UVs in metres. */
export class Builder {
  buckets = new Map<string, Bucket>();
  colliders: { min: V3; max: V3 }[] = [];

  bucket(k: string) {
    let b = this.buckets.get(k);
    if (!b) this.buckets.set(k, (b = { pos: [], nor: [], uv: [], col: [] }));
    return b;
  }

  add(key: string, geo: T.BufferGeometry, o: AddOpts = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (!g.attributes.normal) g.computeVertexNormals();
    const b = this.bucket(key),
      P = g.attributes.position,
      Nn = g.attributes.normal,
      U = g.attributes.uv,
      Cc = g.attributes.color;
    const nm = o.m ? new T.Matrix3().getNormalMatrix(o.m) : null;
    const flip = o.m ? o.m.determinant() < 0 : false;
    const c = o.c ?? [1, 1, 1],
      mode = o.uv ?? 'box',
      us = o.us ?? 1,
      uo = o.uo ?? [0, 0];
    // wood: the grain follows the longest side of the piece, shifted from one piece to the next; the offset of 64
    // tells the shader that orientation is done
    const wood = (key === 'wood' || key === 'paintwood') && mode !== 'keep';
    let long = 0,
      gu = 0,
      gw = 0;
    if (wood) {
      g.computeBoundingBox();
      const e = g.boundingBox!.getSize(new T.Vector3()).toArray();
      long = e.indexOf(Math.max(...e));
      if (e[long] < 4) {
        const h = b.pos.length * 0.0137;
        gu = 64 + (h % 7);
        gw = (h * 1.7) % 5;
      }
    }
    for (let i = 0; i < P.count; i += 3) {
      const idx = flip ? [i, i + 2, i + 1] : [i, i + 1, i + 2];
      const vs = [A, Bv, C];
      for (let k = 0; k < 3; k++) vs[k].fromBufferAttribute(P, idx[k]);
      const loc = vs.map((v) => [v.x, v.y, v.z]);
      N.copy(Bv).sub(A).cross(C.clone().sub(A));
      let ln = [Math.abs(N.x), Math.abs(N.y), Math.abs(N.z)];
      if (o.m) for (const v of vs) v.applyMatrix4(o.m);
      N.copy(Bv).sub(A).cross(C.clone().sub(A));
      const wn = [Math.abs(N.x), Math.abs(N.y), Math.abs(N.z)];
      const an = mode === 'local' ? ln : wn;
      const ax = an[0] > an[1] && an[0] > an[2] ? 0 : an[1] > an[2] ? 1 : 2;
      for (let k = 0; k < 3; k++) {
        const v = vs[k],
          q = mode === 'local' ? loc[k] : [v.x, v.y, v.z];
        b.pos.push(v.x, v.y, v.z);
        N.fromBufferAttribute(Nn, idx[k]);
        if (nm) N.applyMatrix3(nm).normalize();
        b.nor.push(N.x, N.y, N.z);
        if (mode === 'keep' && U) b.uv.push(U.getX(idx[k]) * us + uo[0], U.getY(idx[k]) * us + uo[1]);
        else if (gu) {
          const n3 = ln[0] > ln[1] && ln[0] > ln[2] ? 0 : ln[1] > ln[2] ? 1 : 2,
            a = n3 === long ? (n3 + 1) % 3 : long,
            d = 3 - n3 - a;
          b.uv.push(loc[k][a] + gu, loc[k][d] + gw + n3 * 0.37);
        } else {
          const u = ax === 0 ? q[2] : q[0],
            w = ax === 1 ? q[2] : q[1];
          b.uv.push(u * us + uo[0], w * us + uo[1]);
        }
        if (Cc) b.col.push(c[0] * Cc.getX(idx[k]), c[1] * Cc.getY(idx[k]), c[2] * Cc.getZ(idx[k]));
        else b.col.push(c[0], c[1], c[2]);
      }
    }
  }

  box(key: string, min: V3, max: V3, o: AddOpts & { bevel?: number; solid?: boolean } = {}) {
    const w = max[0] - min[0],
      h = max[1] - min[1],
      d = max[2] - min[2];
    const g = o.bevel ? cbox(w, h, d, o.bevel) : new T.BoxGeometry(w, h, d);
    g.translate((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2);
    this.add(key, g, o);
    if (o.solid) this.collide(min, max);
  }
  /** A box the player cannot cross. Can be handed over as it is: `new Stock(pieces, builder.collide)`. */
  collide = (min: V3, max: V3) => {
    this.colliders.push({ min, max });
  };

  /** Bar between two points, w × h section. */
  beam(key: string, a: V3, b: V3, w: number, h: number, o: AddOpts & { bevel?: number; roll?: number } = {}) {
    const va = new T.Vector3(...a),
      vb = new T.Vector3(...b),
      d = vb.clone().sub(va),
      len = d.length();
    d.normalize();
    const up = Math.abs(d.y) > 0.98 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0);
    const z = d.clone().cross(up).normalize(),
      y = z.clone().cross(d).normalize();
    const m = new T.Matrix4().makeBasis(d, y, z).setPosition(va.add(vb).multiplyScalar(0.5));
    if (o.roll) m.multiply(new T.Matrix4().makeRotationX(o.roll));
    const g = o.bevel ? cbox(len, h, w, o.bevel) : new T.BoxGeometry(len, h, w);
    this.add(key, g, { uv: 'local', ...o, m });
  }

  /**
   * Piece of wood from a to b, w wide, h thick: the grain of the scan follows the piece and each face takes a whole
   * plank. up: normal of the wide face.
   */
  wood(
    key: string,
    a: V3,
    b: V3,
    w: number,
    h: number,
    o: { up?: V3; bevel?: number; c?: V3; k?: number; R?: () => number } = {},
  ) {
    const q = WOOD_TILES[key],
      K = this.bucket(key),
      va = new T.Vector3(...a),
      vb = new T.Vector3(...b),
      d = vb.clone().sub(va),
      len = d.length();
    d.normalize();
    const up = o.up ? new T.Vector3(...o.up) : Math.abs(d.y) > 0.98 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0),
      z = d.clone().cross(up).normalize(),
      y = z.clone().cross(d).normalize();
    const m = new T.Matrix4().makeBasis(d, y, z).setPosition(va.add(vb).multiplyScalar(0.5)),
      g = o.bevel ? cbox(len, h, w, o.bevel) : new T.BoxGeometry(len, h, w).toNonIndexed(),
      P = g.attributes.position.array,
      Nn = g.attributes.normal.array;
    const R = o.R ?? Math.random,
      n = q.b.length - 1,
      r = [R(), R(), R(), R()],
      c = o.c ?? [1, 1, 1],
      t = 0.86 + 0.28 * R(),
      e = m.elements;
    for (let i = 0; i < P.length; i += 9) {
      const nx = P.length ? Math.abs(Nn[i] + Nn[i + 3] + Nn[i + 6]) : 0,
        ny = Math.abs(Nn[i + 1] + Nn[i + 4] + Nn[i + 7]),
        nz = Math.abs(Nn[i + 2] + Nn[i + 5] + Nn[i + 8]),
        ax = nx > ny && nx > nz ? 0 : ny >= nz ? 1 : 2,
        sg = (ax === 1 ? Nn[i + 1] : Nn[i + 2]) < 0 ? 1 : 0;
      const k = Math.floor(((o.k ?? r[0] * n) + ax * 1.7 + sg * 2.3) % n),
        b0 = q.b[k],
        bw = q.b[k + 1] - b0,
        re = ax === 2 ? h : w,
        fr = Math.min(1, re / (bw * q.s * 0.94)),
        st = (1 - fr) * r[1];
      for (let j = 0; j < 9; j += 3) {
        const x = P[i + j],
          yy = P[i + j + 1],
          zz = P[i + j + 2],
          ac = (ax === 2 ? yy / h : zz / w) + 0.5,
          al = (ax === 0 ? yy : x) / q.s + r[2] * 7 + ax * 0.31 + sg * 0.47,
          u = b0 + bw * (0.03 + 0.94 * (st + fr * ac));
        K.pos.push(
          e[0] * x + e[4] * yy + e[8] * zz + e[12],
          e[1] * x + e[5] * yy + e[9] * zz + e[13],
          e[2] * x + e[6] * yy + e[10] * zz + e[14],
        );
        const a0 = Nn[i + j],
          a1 = Nn[i + j + 1],
          a2 = Nn[i + j + 2];
        K.nor.push(
          e[0] * a0 + e[4] * a1 + e[8] * a2,
          e[1] * a0 + e[5] * a1 + e[9] * a2,
          e[2] * a0 + e[6] * a1 + e[10] * a2,
        );
        if (q.layer) K.uv.push(al, u);
        else K.uv.push(u, al);
        K.col.push(c[0] * t, c[1] * t, c[2] * t);
      }
    }
  }

  /**
   * Curved piece of wood: w × h section following a line, in one piece, grain along its length. ups: normal of the
   * wide face at each point (or a single one).
   */
  lath(
    key: string,
    pts: V3[],
    ups: V3 | V3[],
    w: number,
    h: number,
    o: { c?: V3; R?: () => number; bevel?: number; taper?: (t: number) => number } = {},
  ) {
    const q = WOOD_TILES[key],
      K = this.bucket(key),
      R = o.R ?? Math.random,
      n = q.b.length - 1,
      k = Math.floor(R() * n) % n,
      b0 = q.b[k],
      bw = q.b[k + 1] - b0,
      r = [R(), R()],
      c = o.c ?? [1, 1, 1],
      t = 0.86 + 0.28 * R(),
      bv = Math.min(o.bevel ?? 0.004, w * 0.4, h * 0.4),
      N1 = pts.length - 1;
    const P = pts.map((p) => new T.Vector3(...p)),
      sec = [
        [-1, 1, 1],
        [1, 1, 1],
        [1, 1, 0],
        [1, -1, 0],
        [1, -1, 1],
        [-1, -1, 1],
        [-1, -1, 0],
        [-1, 1, 0],
      ];
    let s = 0;
    const A: { v: T.Vector3[]; s: number }[] = [],
      cen: T.Vector3[] = [];
    for (let i = 0; i <= N1; i++) {
      const d = P[Math.min(N1, i + 1)]
          .clone()
          .sub(P[Math.max(0, i - 1)])
          .normalize(),
        up = new T.Vector3(...((Array.isArray(ups[0]) ? (ups as V3[])[i] : ups) as V3)),
        z = d.clone().cross(up).normalize(),
        y = z.clone().cross(d).normalize(),
        f = o.taper ? o.taper(i / N1) : 1;
      if (i) s += P[i].distanceTo(P[i - 1]);
      A.push({
        s,
        v: sec.map(([a, b, e]) =>
          P[i]
            .clone()
            .addScaledVector(z, a * ((w * f) / 2 - (e ? bv : 0)))
            .addScaledVector(y, b * (h / 2 - (e ? 0 : bv))),
        ),
      });
      cen.push(P[i]);
    }
    // each face takes its own width of plank: the sides of a tall piece would otherwise be stretched, grain across
    const strips = [w, bv, h, bv, w, bv, h, bv].map((side, j) => {
      const f = Math.min(0.94, side / (bw * q.s)),
        start = 0.03 + (0.94 - f) * ((r[1] + (j >> 1) * 0.37) % 1);
      return [start, start + f];
    });
    const uv = (j: number, edge: number, x: number): [number, number] => {
        const u = b0 + bw * strips[j][edge],
          l = x / q.s + r[0] * 7 + (j >> 1) * 0.31;
        return q.layer ? [l, u] : [u, l];
      },
      end = (j: number): [number, number] => {
        const u = b0 + bw * (0.03 + Math.min(0.94, w / (bw * q.s)) * (sec[j][0] * 0.5 + 0.5)),
          l = (sec[j][1] * h * 0.5) / q.s + r[0] * 7;
        return q.layer ? [l, u] : [u, l];
      };
    const tri = (
      a: T.Vector3,
      b: T.Vector3,
      e: T.Vector3,
      ua: [number, number],
      ub: [number, number],
      ue: [number, number],
      m: T.Vector3,
    ) => {
      const nn = b.clone().sub(a).cross(e.clone().sub(a));
      if (nn.lengthSq() < 1e-16) return;
      nn.normalize();
      let q1: [T.Vector3, [number, number]][] = [
        [a, ua],
        [b, ub],
        [e, ue],
      ];
      if (nn.dot(a.clone().add(b).add(e).divideScalar(3).sub(m)) < 0) {
        q1 = [q1[0], q1[2], q1[1]];
        nn.negate();
      }
      for (const [v, u] of q1) {
        K.pos.push(v.x, v.y, v.z);
        K.nor.push(nn.x, nn.y, nn.z);
        K.uv.push(...u);
        K.col.push(c[0] * t, c[1] * t, c[2] * t);
      }
    };
    for (let i = 0; i < N1; i++) {
      const m = cen[i]
        .clone()
        .add(cen[i + 1])
        .multiplyScalar(0.5);
      for (let j = 0; j < 8; j++) {
        const j2 = (j + 1) % 8,
          a = A[i].v[j],
          b = A[i].v[j2],
          e = A[i + 1].v[j2],
          f = A[i + 1].v[j],
          u0 = uv(j, 0, A[i].s),
          u1 = uv(j, 1, A[i].s),
          u2 = uv(j, 1, A[i + 1].s),
          u3 = uv(j, 0, A[i + 1].s);
        tri(a, b, e, u0, u1, u2, m);
        tri(a, e, f, u0, u2, u3, m);
      }
    }
    for (const [i, sg] of [
      [0, -1],
      [N1, 1],
    ]) {
      const d = P[Math.min(N1, i + 1)]
          .clone()
          .sub(P[Math.max(0, i - 1)])
          .normalize(),
        m = P[i].clone().addScaledVector(d, -sg * 0.5);
      for (let j = 1; j < 7; j++) tri(A[i].v[0], A[i].v[j], A[i].v[j + 1], end(0), end(j), end(j + 1), m);
    }
  }

  /** Three-strand rope: the grooves between the strands wind around the line. */
  rope(key: string, pts: V3[], r: number, o: { c?: V3; closed?: boolean; twist?: number; tension?: number } = {}) {
    const cv = new T.CatmullRomCurve3(
        pts.map((p) => new T.Vector3(...p)),
        !!o.closed,
        'centripetal',
        o.tension ?? 0.5,
      ),
      len = cv.getLength(),
      n = Math.max(4, Math.round(len / (r * (o.twist ?? 2.2)))),
      M = 12,
      F = cv.computeFrenetFrames(n, !!o.closed),
      K = this.bucket(key),
      c = o.c ?? [0.4, 0.32, 0.205],
      V: T.Vector3[][] = [],
      NN: T.Vector3[][] = [],
      O: number[][] = [];
    cv.arcLengthDivisions = Math.max(200, n);
    cv.updateArcLengths();
    for (let i = 0; i <= n; i++) {
      const p = cv.getPointAt(i / n),
        tw = (((i / n) * len) / (r * 7.5)) * 6.2832,
        a: T.Vector3[] = [],
        b: T.Vector3[] = [],
        u: number[] = [];
      for (let j = 0; j <= M; j++) {
        const t = (j / M) * 6.2832,
          l = Math.abs(Math.cos(1.5 * (t - tw))),
          q = r * (0.7 + 0.34 * Math.sqrt(l)),
          dn = F.normals[i].clone().multiplyScalar(Math.cos(t)).addScaledVector(F.binormals[i], Math.sin(t));
        a.push(p.clone().addScaledVector(dn, q));
        u.push(0.45 + 0.6 * l);
        b.push(dn);
      }
      V.push(a);
      NN.push(b);
      O.push(u);
    }
    for (let i = 0; i < n; i++)
      for (let j = 0; j < M; j++)
        for (const [x, y] of [
          [0, 0],
          [1, 1],
          [1, 0],
          [0, 0],
          [0, 1],
          [1, 1],
        ]) {
          const v = V[i + x][j + y],
            a = V[i + x][Math.max(0, j + y - 1)],
            b = V[i + x][Math.min(M, j + y + 1)],
            t = b.clone().sub(a).normalize(),
            d = V[Math.min(n, i + x + 1)][j + y]
              .clone()
              .sub(V[Math.max(0, i + x - 1)][j + y])
              .normalize(),
            nn = d.cross(t).normalize(),
            k = O[i + x][j + y];
          if (nn.dot(NN[i + x][j + y]) < 0) nn.negate();
          K.pos.push(v.x, v.y, v.z);
          K.nor.push(nn.x, nn.y, nn.z);
          K.uv.push(((j + y) / M) * r * 6.28, ((i + x) / n) * len);
          K.col.push(c[0] * k, c[1] * k, c[2] * k);
        }
  }

  tube(
    key: string,
    pts: V3[],
    r: number,
    seg = 24,
    rad = 10,
    o: AddOpts & { closed?: boolean; tension?: number } = {},
  ) {
    const curve = new T.CatmullRomCurve3(
      pts.map((p) => new T.Vector3(...p)),
      !!o.closed,
      'centripetal',
      o.tension ?? 0.5,
    );
    const g = new T.TubeGeometry(curve, seg, r, Math.max(rad, r > 0.035 ? 18 : r > 0.014 ? 14 : 8), !!o.closed); // enough sides to stay round at one metre
    const len = curve.getLength(),
      U = g.attributes.uv;
    for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * len, U.getY(i) * r * 6.283);
    this.add(key, g, { uv: 'keep', ...o });
  }

  lathe(key: string, profile: [number, number][], seg: number, o: AddOpts = {}) {
    const g = new T.LatheGeometry(
      profile.map((p) => new T.Vector2(p[0], p[1])),
      seg,
    );
    const U = g.attributes.uv;
    let len = 0,
      rm = 0;
    const cum = [0];
    for (let i = 1; i < profile.length; i++) {
      len += Math.hypot(profile[i][0] - profile[i - 1][0], profile[i][1] - profile[i - 1][1]);
      cum.push(len);
    }
    for (const p of profile) rm = Math.max(rm, p[0]);
    for (let i = 0; i < U.count; i++)
      U.setXY(i, U.getX(i) * rm * 6.283, cum[Math.round(U.getY(i) * (profile.length - 1))]);
    this.add(key, g, { uv: 'keep', ...o });
  }

  build() {
    const out = new Map<string, T.BufferGeometry>();
    for (const [k, b] of this.buckets) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(new Float32Array(b.pos), 3));
      g.setAttribute('normal', new T.BufferAttribute(new Float32Array(b.nor), 3));
      g.setAttribute('uv', new T.BufferAttribute(new Float32Array(b.uv), 2));
      g.setAttribute('color', new T.BufferAttribute(new Float32Array(b.col), 3));
      g.computeBoundingSphere();
      g.computeBoundingBox();
      out.set(k, g);
    }
    return out;
  }
}

/** Box with chamfered edges: the edges catch the light. */
export function cbox(w: number, h: number, d: number, c = 0.01) {
  c = Math.min(c, w * 0.45, h * 0.45, d * 0.45);
  const H = [w / 2, h / 2, d / 2];
  const P = (s: number[], ax: number) =>
    new T.Vector3(...([0, 1, 2].map((i) => s[i] * (i === ax ? H[i] : H[i] - c)) as V3));
  const pos: number[] = [],
    nor: number[] = [];
  const tri = (a: T.Vector3, b: T.Vector3, e: T.Vector3) => {
    const n = b.clone().sub(a).cross(e.clone().sub(a)).normalize();
    const mid = a.clone().add(b).add(e);
    if (n.dot(mid) < 0) {
      const t = b;
      b = e;
      e = t;
      n.negate();
    }
    for (const v of [a, b, e]) {
      pos.push(v.x, v.y, v.z);
      nor.push(n.x, n.y, n.z);
    }
  };
  const quad = (a: T.Vector3, b: T.Vector3, e: T.Vector3, f: T.Vector3) => {
    tri(a, b, e);
    tri(a, e, f);
  };
  for (let ax = 0; ax < 3; ax++)
    for (const s of [-1, 1]) {
      const u = (ax + 1) % 3,
        v = (ax + 2) % 3;
      const q = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([a, b]) => {
        const k = [0, 0, 0];
        k[ax] = s;
        k[u] = a;
        k[v] = b;
        return P(k, ax);
      });
      quad(q[0], q[1], q[2], q[3]);
      for (const t of [-1, 1]) {
        // edge between faces ax and u, along v
        const k0 = [0, 0, 0],
          k1 = [0, 0, 0];
        k0[ax] = k1[ax] = s;
        k0[u] = k1[u] = t;
        k0[v] = -1;
        k1[v] = 1;
        quad(P(k0, ax), P(k1, ax), P(k1, u), P(k0, u));
      }
    }
  for (const x of [-1, 1])
    for (const y of [-1, 1]) for (const z of [-1, 1]) tri(P([x, y, z], 0), P([x, y, z], 1), P([x, y, z], 2));
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  return g;
}

/** Warps a volume with noise, then recomputes the normals (smooth or faceted). */
export function warp(g: T.BufferGeometry, amp: number, freq: number, seed = 0, flat = false) {
  const p = g.attributes.position;
  const v = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = [0, 1, 2].map(
      (k) =>
        vnoise(v.x * freq + k * 17.3, v.y * freq, v.z * freq, seed + k) +
        0.5 * vnoise(v.x * freq * 2.1 + k * 7.3, v.y * freq * 2.1, v.z * freq * 2.1, seed + k + 9),
    );
    p.setXYZ(i, v.x + n[0] * amp, v.y + n[1] * amp, v.z + n[2] * amp);
  }
  const o = flat && g.index ? g.toNonIndexed() : g;
  o.computeVertexNormals();
  return o;
}
