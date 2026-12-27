// The lighter versions of an object, judged by eye rather than by a number of triangles: each one is drawn under four
// angles at the size it has on screen when it takes over, and the lightest whose outline and colours do not change is
// kept. Aiming for a number of triangles loses walls, handles and masts that nobody notices until too late.
import { MeshoptSimplifier as simplifier } from 'meshoptimizer';

/**
 * @typedef {object} Mesh one object; the vertices are shared by its three versions
 * @property {Float32Array} position
 * @property {Float32Array} normal
 * @property {Float32Array} uv in the atlas, v upwards
 * @property {Uint8Array} layer of the atlas, for each vertex
 * @property {boolean} cutout leaves: only their outline counts
 * @property {Uint32Array} index
 */
/** @typedef {{ side: number, bits: number, rgb: Uint8Array | Buffer }} Thumbnail one layer of the atlas, made small, first line at the top */

/** Points thrown on the surface to draw it. */
const POINTS = 130_000;
/**
 * Versions: size on screen in pixels when it takes over, share of the outline and level of colour (0 to 255) that may
 * change, shares of the triangles to try, error allowed to the simplifier.
 */
const VERSIONS = [
  { size: 640, outline: 0.006, colour: 4, parts: [0.03, 0.06, 0.12, 0.2, 0.3, 0.45, 0.62, 0.8], error: 0.004 },
  { size: 230, outline: 0.016, colour: 7, parts: [0.12, 0.2, 0.3, 0.42, 0.55, 0.7, 0.85], error: 0.03 },
  { size: 80, outline: 0.032, colour: 9, parts: [0.03, 0.05, 0.08, 0.12, 0.18, 0.26, 0.36, 0.5], error: 0.08 },
];
/** Below this number of triangles, the first version is left alone. */
const SMALL = 1500;

const turn = (/** @type {number} */ a, /** @type {number} */ b) => {
  const [c, s, d, t] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)];
  return [c, 0, s, s * t, d, -c * t, -s * d, t, c * d];
};
const VIEWS = [turn(0, 0), turn(1.571, 0), turn(0.7, 0.55), turn(3.8, 0.35)];
const LIGHT = [0.35, 0.65, 0.67];

/** Same numbers at every run. */
const random = (/** @type {number} */ seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
/** Area of each triangle, twice, as a running sum. */
function areas(/** @type {Float32Array} */ P, /** @type {Uint32Array} */ index) {
  const sum = new Float64Array(index.length / 3);
  let s = 0;
  for (let t = 0; t < sum.length; t++) {
    const [a, b, c] = [index[t * 3] * 3, index[t * 3 + 1] * 3, index[t * 3 + 2] * 3],
      [x, y, z] = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]],
      [u, v, w] = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]];
    sum[t] = s += Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u);
  }
  return sum;
}

/** @typedef {{ outline: Uint8Array, colour: Float32Array | null }} View */

/** Draws the object as a cloud of points under the four angles. */
function draw(
  /** @type {Mesh} */ mesh,
  /** @type {Uint32Array} */ index,
  /** @type {Thumbnail[]} */ atlas,
  /** @type {number[]} */ centre,
  /** @type {number} */ scale,
  /** @type {number} */ size,
  coloured = true,
  seed = 1,
) {
  const { position: P, normal: N, uv: U, layer: L } = mesh,
    sum = areas(P, index),
    total = sum[sum.length - 1],
    next = random(seed),
    n = size * size,
    points = Math.min(POINTS, n * 4),
    /** @type {{ outline: Uint8Array, colour: Float32Array, depth: Float32Array }[]} */
    out = VIEWS.map(() => ({
      outline: new Uint8Array(n),
      colour: new Float32Array(coloured ? n * 3 : 0),
      depth: new Float32Array(coloured ? n : 0).fill(-1e9),
    }));
  for (let i = 0; i < points; i++) {
    const at = next() * total;
    let a = 0,
      b = sum.length - 1;
    while (a < b) {
      const m = (a + b) >> 1;
      if (sum[m] < at) a = m + 1;
      else b = m;
    }
    let u = next(),
      v = next();
    if (u + v > 1) [u, v] = [1 - u, 1 - v];
    const w = 1 - u - v,
      [i0, i1, i2] = [index[a * 3], index[a * 3 + 1], index[a * 3 + 2]],
      mix = (/** @type {Float32Array} */ q, /** @type {number} */ k, /** @type {number} */ c) =>
        q[i0 * k + c] * w + q[i1 * k + c] * u + q[i2 * k + c] * v,
      x = mix(P, 3, 0) - centre[0],
      y = mix(P, 3, 1) - centre[1],
      z = mix(P, 3, 2) - centre[2];
    let r = 0,
      g = 0,
      l = 0,
      nx = 0,
      ny = 0,
      nz = 0;
    if (coloured) {
      const { side, bits, rgb } = atlas[L[i0]],
        px = Math.min(side - 1, Math.max(0, mix(U, 2, 0) * side)) | 0,
        py = Math.min(side - 1, Math.max(0, (1 - mix(U, 2, 1)) * side)) | 0,
        q = (py * side + px) * bits;
      [r, g, l] = [rgb[q], rgb[q + 1], rgb[q + 2]];
      [nx, ny, nz] = [mix(N, 3, 0), mix(N, 3, 1), mix(N, 3, 2)];
      const d = Math.hypot(nx, ny, nz) || 1;
      [nx, ny, nz] = [nx / d, ny / d, nz / d];
    }
    for (let k = 0; k < VIEWS.length; k++) {
      const m = VIEWS[k],
        e = out[k],
        sx = Math.min(size - 1, Math.max(0, (m[0] * x + m[1] * y + m[2] * z) * scale + size / 2)) | 0,
        sy = Math.min(size - 1, Math.max(0, (m[3] * x + m[4] * y + m[5] * z) * scale + size / 2)) | 0,
        j = sy * size + sx;
      e.outline[j] = 1;
      if (!coloured) continue;
      const depth = m[6] * x + m[7] * y + m[8] * z;
      if (depth < e.depth[j]) continue;
      e.depth[j] = depth;
      const lit =
        0.45 +
        0.75 *
          Math.abs(
            (m[0] * nx + m[1] * ny + m[2] * nz) * LIGHT[0] +
              (m[3] * nx + m[4] * ny + m[5] * nz) * LIGHT[1] +
              (m[6] * nx + m[7] * ny + m[8] * nz) * LIGHT[2],
          );
      e.colour[j * 3] = r * lit;
      e.colour[j * 3 + 1] = g * lit;
      e.colour[j * 3 + 2] = l * lit;
    }
  }
  return out.map(({ outline, colour }) => ({ outline, colour: coloured ? soften(outline, colour, size) : null }));
}
/** Average colour over five pixels by five, of what the object covers. */
function soften(/** @type {Uint8Array} */ mask, /** @type {Float32Array} */ colour, /** @type {number} */ size) {
  const out = new Float32Array(colour.length),
    // sums over a rectangle, from a table of running sums
    table = new Float64Array((size + 1) * (size + 1) * 4),
    row = (size + 1) * 4;
  for (let y = 0; y < size; y++)
    for (let c = 0; c < 4; c++) {
      let s = 0;
      for (let x = 0; x < size; x++) {
        const j = y * size + x;
        s += c < 3 ? colour[j * 3 + c] : mask[j];
        table[(y + 1) * row + (x + 1) * 4 + c] = table[y * row + (x + 1) * 4 + c] + s;
      }
    }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const j = y * size + x;
      if (!mask[j]) continue;
      const [x0, x1, y0, y1] = [Math.max(0, x - 2), Math.min(size, x + 3), Math.max(0, y - 2), Math.min(size, y + 3)],
        box = (/** @type {number} */ c) =>
          table[y1 * row + x1 * 4 + c] -
          table[y1 * row + x0 * 4 + c] -
          table[y0 * row + x1 * 4 + c] +
          table[y0 * row + x0 * 4 + c],
        n = box(3);
      for (let c = 0; c < 3; c++) out[j * 3 + c] = box(c) / n;
    }
  return out;
}
/** The outline, one pixel wider. */
function widen(/** @type {Uint8Array} */ m, /** @type {number} */ size) {
  const out = new Uint8Array(m.length);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++)
      if (m[y * size + x])
        for (let j = Math.max(0, y - 1); j <= Math.min(size - 1, y + 1); j++)
          for (let i = Math.max(0, x - 1); i <= Math.min(size - 1, x + 1); i++) out[j * size + i] = 1;
  return out;
}
/** Share of a that lies outside b. */
function beyond(/** @type {Uint8Array} */ a, /** @type {Uint8Array} */ b) {
  let n = 0,
    out = 0;
  for (let i = 0; i < a.length; i++)
    if (a[i]) {
      n++;
      if (!b[i]) out++;
    }
  return out / Math.max(1, n);
}
/** Average gap in colour where both views show the object. */
function gap(/** @type {View} */ a, /** @type {View} */ b) {
  let n = 0,
    s = 0;
  for (let i = 0; i < a.outline.length; i++)
    if (a.outline[i] && b.outline[i]) {
      n += 3;
      for (let c = 0; c < 3; c++) s += Math.abs(a.colour[i * 3 + c] - b.colour[i * 3 + c]);
    }
  return n ? s / n : 0;
}

/**
 * The mesh sewn back together: the seams of its texture no longer stop the simplifier. Each triangle then takes points
 * that belong to the same patch of texture.
 */
function sew(/** @type {Mesh} */ { position: P, normal: N, uv: U, layer: L, index }, /** @type {number} */ extent) {
  const count = P.length / 3,
    first = new Uint32Array(count),
    patch = new Uint32Array(count).map((_, i) => i),
    /** @type {Map<string, number>} */
    seen = new Map(),
    /** @type {Map<number, number[]>} */
    twins = new Map(),
    root = (/** @type {number} */ i) => {
      while (patch[i] !== i) i = patch[i] = patch[patch[i]];
      return i;
    };
  for (let i = 0; i < count; i++) {
    const k = [0, 1, 2].map((c) => Math.round((P[i * 3 + c] / extent) * 1e5)).join();
    if (!seen.has(k)) seen.set(k, i);
    first[i] = /** @type {number} */ (seen.get(k));
  }
  for (let t = 0; t < index.length; t += 3) {
    patch[root(index[t])] = root(index[t + 1]);
    patch[root(index[t + 1])] = root(index[t + 2]);
  }
  for (const i of new Set(index)) twins.set(first[i], [...(twins.get(first[i]) ?? []), i]);
  return {
    index: index.map((i) => first[i]),
    unpick(/** @type {Uint32Array} */ welded) {
      const out = new Uint32Array(welded.length),
        f = [0, 0, 0],
        facing = (/** @type {number} */ i) => N[i * 3] * f[0] + N[i * 3 + 1] * f[1] + N[i * 3 + 2] * f[2];
      for (let t = 0; t < welded.length; t += 3) {
        const [a, b, c] = [welded[t] * 3, welded[t + 1] * 3, welded[t + 2] * 3],
          [x, y, z] = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]],
          [u, v, w] = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]];
        [f[0], f[1], f[2]] = [y * w - z * v, z * u - x * w, x * v - y * u];
        const l = Math.hypot(...f) || 1;
        for (let k = 0; k < 3; k++) f[k] /= l;
        const choices = [0, 1, 2].map((k) => /** @type {number[]} */ (twins.get(first[welded[t + k]]))),
          best = choices.map((l) => l.reduce((p, q) => (facing(q) > facing(p) ? q : p))),
          patches = new Set(choices.flat().map(root));
        let score = -Infinity;
        for (const p of patches) {
          let common = 0;
          const corner = choices.map((l, k) => {
              const own = l.filter((i) => root(i) === p);
              if (own.length) common++;
              return own.length ? own.reduce((a, b) => (facing(b) > facing(a) ? b : a)) : best[k];
            }),
            spread = Math.max(
              ...[0, 1].map((c) => {
                const v = corner.map((i) => U[i * 2 + c]);
                return Math.max(...v) - Math.min(...v);
              }),
            ),
            s =
              common * 10 +
              corner.reduce((s, i) => s + facing(i), 0) -
              4 * spread -
              (new Set(corner.map((i) => L[i])).size > 1 ? 5 : 0);
          if (s > score) [score, out[t], out[t + 1], out[t + 2]] = [s, corner[0], corner[1], corner[2]];
        }
      }
      return out;
    },
  };
}

/**
 * The three versions of an object: the scan rid of the triangles nobody sees, then the one for a few metres, then the
 * one for the distance.
 * @returns {Promise<Uint32Array[]>}
 */
export async function versions(/** @type {Mesh} */ mesh, /** @type {Thumbnail[]} */ atlas) {
  await simplifier.ready;
  const { position: P, index, cutout } = mesh,
    low = [Infinity, Infinity, Infinity],
    high = [-Infinity, -Infinity, -Infinity];
  for (const i of index)
    for (let c = 0; c < 3; c++) {
      low[c] = Math.min(low[c], P[i * 3 + c]);
      high[c] = Math.max(high[c], P[i * 3 + c]);
    }
  const extent = Math.hypot(...high.map((v, c) => v - low[c])),
    centre = high.map((v, c) => (v + low[c]) / 2),
    sewn = sew(mesh, extent),
    all = index.length / 3,
    /** @type {Uint32Array[]} */
    out = [];
  let source = index,
    base = all;
  for (const [level, { size, outline, colour, parts, error }] of VERSIONS.entries()) {
    if (!level && all <= SMALL) {
      out.push(index);
      continue;
    }
    const scale = (size - 6) / extent,
      see = (/** @type {Uint32Array} */ i, coloured = !cutout, seed = 1) =>
        draw(mesh, i, atlas, centre, scale, size, coloured, seed),
      full = see(index),
      wide = full.map((v) => widen(v.outline, size)),
      // two draws of the same object already differ by this much
      noise = cutout ? 0 : Math.max(...see(index, true, 2).map((v, k) => gap(v, full[k]))),
      same = (/** @type {Uint32Array} */ i) => {
        const views = see(i, false);
        if (views.some((v, k) => beyond(full[k].outline, widen(v.outline, size)) > outline)) return false;
        if (views.some((v, k) => beyond(v.outline, wide[k]) > outline)) return false;
        return cutout || Math.max(...see(i).map((v, k) => gap(v, full[k]))) <= noise + colour;
      },
      tried = new Set();
    /** @type {Uint32Array | null} */
    let kept = null;
    for (const part of parts) {
      const goal = Math.max(40, Math.round(base * part)) * 3;
      if (goal >= source.length * 0.92 || (kept && kept.length <= goal * 1.3)) break;
      const light = (
        /** @type {Uint32Array} */ from,
        /** @type {number} */ e,
        /** @type {import('meshoptimizer').SimplifierFlags[]} */ ...flags
      ) => simplifier.simplify(from, P, 3, goal, e, flags)[0];
      for (const [how, make] of /** @type {const} */ ([
        ['plain', () => light(source, error)],
        ['pruned', () => light(source, error, 'Prune')],
        ['sewn', () => light(sewn.index, error)],
        ['sewn', () => light(sewn.index, error * 2.5)],
        ['rough', () => (level ? simplifier.simplifySloppy(index, P, 3, null, goal, 0.04)[0] : source)],
      ])) {
        const i = make();
        if (i.length < 9 || i.length > source.length * 0.92 || (kept && i.length >= kept.length * 0.85)) continue;
        if (tried.has(how + i.length)) continue;
        tried.add(how + i.length);
        const candidate = how === 'sewn' ? sewn.unpick(i) : i;
        if (same(candidate)) kept = candidate;
      }
    }
    out.push((source = kept ?? source));
    if (!level) base = source.length / 3;
  }
  return out;
}
