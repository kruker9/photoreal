import type { World } from '../level';
import type { Material } from '../materials/types';

/** Triangles of the world for ray tracing: positions, albedo and share of transmitted light (foliage). */
export type Tris = { n: number; pos: Float32Array; col: Uint8Array };
export function triangles(
  w: World,
  materials: Record<string, Material>,
  /** Which materials to keep, all of them by default. */
  keep: (material: string) => boolean = () => true,
): Tris {
  let n = 0;
  const instances = (w.instances ?? [])
    .filter((i) => i.bake && keep(i.mat))
    .map((i) => ({ ...i, geo: i.geo.index ? i.geo.toNonIndexed() : i.geo }));
  const geos = [...w.geos].filter(([k]) => materials[k]?.albedo && keep(k));
  for (const [, g] of geos) n += g.attributes.position.count / 3;
  for (const i of instances) n += (i.geo.attributes.position.count / 3) * (i.m.length / 16);
  const pos = new Float32Array(n * 9),
    col = new Uint8Array(n * 4);
  let t = 0;
  for (const [k, g] of geos) {
    const a = materials[k].albedo!,
      P = g.attributes.position.array as Float32Array,
      C = g.attributes.color.array,
      m = P.length / 9;
    pos.set(P, t * 9);
    for (let i = 0; i < m; i++)
      for (let j = 0; j < 3; j++) col[(t + i) * 4 + j] = Math.min(0.85, a[j] * C[i * 9 + j]) * 255 + 0.5;
    t += m;
  }
  for (const it of instances) {
    const P = it.geo.attributes.position.array as Float32Array,
      m = P.length / 9,
      let_ = Math.round((materials[it.mat]?.transmission ?? 0) * 255);
    for (let q = 0; q < it.m.length / 16; q++) {
      const e = it.m,
        o = q * 16,
        r = t * 9;
      for (let i = 0; i < P.length; i += 3) {
        const x = P[i],
          y = P[i + 1],
          z = P[i + 2];
        pos[r + i] = e[o] * x + e[o + 4] * y + e[o + 8] * z + e[o + 12];
        pos[r + i + 1] = e[o + 1] * x + e[o + 5] * y + e[o + 9] * z + e[o + 13];
        pos[r + i + 2] = e[o + 2] * x + e[o + 6] * y + e[o + 10] * z + e[o + 14];
      }
      const c = [0, 1, 2].map(
        (j) =>
          Math.min(
            0.6,
            it.mean
              ? it.mean[j] * (materials[it.mat]?.recipe === 'prop' ? Math.abs(it.c[q * 3 + 2]) : 1)
              : it.c[q * 3 + j] * 1.6,
          ) *
            255 +
          0.5,
      );
      for (let i = 0; i < m; i++) {
        const u = (t + i) * 4;
        col[u] = c[0];
        col[u + 1] = c[1];
        col[u + 2] = c[2];
        col[u + 3] = let_;
      }
      t += m;
    }
  }
  return { n, pos, col };
}
