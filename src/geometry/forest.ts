import { TREES, type Woods } from '../render/landscape';

export interface HorizonOptions {
  /** The whole forest, when `wood` only keeps the trees that can be seen: the others hide the sky as well. */
  among?: Pick<Woods, 'p' | 'i'>;
  /** Height of the treetops above the ground in the distance, 0 in the meadows. */
  canopy?: (x: number, z: number) => number;
  trees?: Record<string, readonly number[]>;
  /** How far the hills count, in metres. */
  reach?: number;
}
/** Neighbours count up to that distance, in metres; beyond, the hills and their canopy. */
const NEAR = 46;

/**
 * What hides the sky from each tree, for `wood.horizon`: slope of the horizon in eight directions, from +x towards +z,
 * seen from halfway up, -10 to 80 degrees on one byte. Reads the ground some thirty times per direction: for thousands of
 * trees, give it a grid rather than a formula, or run it offline and keep the result.
 */
export function horizons(
  wood: Pick<Woods, 'p' | 'i'>,
  ground: (x: number, z: number) => number,
  { among = wood, canopy = () => 0, trees = TREES, reach = 5200 }: HorizonOptions = {},
): Uint8Array {
  const names = Object.keys(trees),
    all = ({ p, i }: Pick<Woods, 'p' | 'i'>) =>
      Array.from({ length: p.length / 4 }, (_, k) => {
        const [, , , , width, height, , crown] = trees[names[Math.abs(i[k * 4]) - 1]],
          s = p[k * 4 + 3];
        return {
          x: p[k * 4],
          y: p[k * 4 + 1],
          z: p[k * 4 + 2],
          h: height * s,
          r: width * s * (crown === 1 ? 0.41 : 0.38),
          crown,
        };
      }),
    cells = new Map<string, ReturnType<typeof all>>(),
    cell = (v: number) => Math.floor(v / NEAR),
    list = all(wood),
    out = new Uint8Array(list.length * 8);
  for (const t of all(among)) {
    if (t.crown === 2) continue;
    const k = `${cell(t.x)} ${cell(t.z)}`,
      l = cells.get(k);
    if (l) l.push(t);
    else cells.set(k, [t]);
  }
  list.forEach((a, j) => {
    const band = a.crown === 2,
      eye = a.y + a.h * (band ? 0.62 : 0.5),
      around: typeof list = [];
    if (!band)
      for (let u = -1; u < 2; u++)
        for (let v = -1; v < 2; v++) around.push(...(cells.get(`${cell(a.x) + u} ${cell(a.z) + v}`) ?? []));
    for (let k = 0; k < 8; k++) {
      const cx = Math.cos((k * Math.PI) / 4),
        cz = Math.sin((k * Math.PI) / 4);
      let slope = -0.2;
      for (let r = band ? 34 : NEAR; r < reach; r *= 1.16) {
        const x = a.x + cx * r,
          z = a.z + cz * r;
        slope = Math.max(slope, (ground(x, z) + canopy(x, z) - eye) / r);
      }
      for (const b of around) {
        const dx = b.x - a.x,
          dz = b.z - a.z,
          along = dx * cx + dz * cz,
          e = Math.abs(dx * cz - dz * cx) / b.r;
        if (along < 1.2 || e > 1) continue; // behind, beside, or itself
        const top = b.crown === 1 ? 1 - e : Math.sqrt(1 - e * e) * 0.92;
        slope = Math.max(slope, (b.y + b.h * top - eye) / Math.max(along, 2.5));
      }
      out[j * 8 + k] = Math.max(0, Math.min(255, Math.round((((Math.atan(slope) * 180) / Math.PI + 10) / 90) * 255)));
    }
  });
  return out;
}
