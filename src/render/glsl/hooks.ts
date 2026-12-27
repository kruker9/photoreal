import type { Box, Hooks, Water, WaterBody } from '../../level';

/** Number written for GLSL. */
export const n = (v: number) => {
  const s = String(+v.toFixed(5));
  return /[.e]/.test(s) ? s : s + '.';
};
export const v3 = (v: readonly number[]) => `vec3(${n(v[0])}, ${n(v[1])}, ${n(v[2])})`;

/**
 * Margin added to the rooms to decide the zone of a point lying on their walls, in metres. Wide in the walls, for the
 * reveals; thin at the floor and the ceiling, otherwise a probe under the slab would light the base of the walls.
 */
const MARGIN = [0.3, 0.06, 0.3];
const zones = (rooms: Box[]) =>
  rooms
    .map((s, i) => ({ s, i }))
    .reverse() // the last room declared wins: a hut can stand inside a hangar
    .map(({ s, i }) => {
      const a = v3(s.min.map((v, k) => v - MARGIN[k])),
        b = v3(s.max.map((v, k) => v + MARGIN[k]));
      return `if (all(greaterThan(p, ${a})) && all(lessThan(p, ${b}))) return ${i + 1};`;
    })
    .join('\n  ') + '\n  return 0;';
const boxes = (rooms: Box[]) =>
  'a = vec3(-1e3);\n  b = vec3(1e3);\n  ' +
  rooms.map((s, i) => `if (z == ${i + 1}) {\n    a = ${v3(s.min)};\n    b = ${v3(s.max)};\n  }`).join('\n  ');

/** Water of a covered pool, then of a lake. */
const POOL: Required<WaterBody> = {
    colour: [0.038, 0.075, 0.07],
    sunlight: [0.56, 0.3, 0.34],
    view: [0.54, 0.27, 0.315],
    sight: 6,
    caustics: [0.45, 5.333],
    silt: 0,
  },
  OPEN: Required<WaterBody> = {
    colour: [0.032, 0.054, 0.044],
    sunlight: [0.555, 0.3, 0.375],
    view: [0.54, 0.285, 0.33],
    sight: 24,
    caustics: [0.6, 2.8],
    silt: 0,
  };
const bodies = ({ pool, open }: Partial<Water> = {}) => {
  const b = [
      { ...POOL, ...pool },
      { ...OPEN, ...open },
    ],
    each = (f: (w: Required<WaterBody>) => string) => b.map(f).join(', ');
  return `// pool, then open water. WATER_LOOK: sight in metres, light between the caustics, their strength, silt
const vec3 WATER_COLOUR[2] = vec3[2](${each((w) => v3(w.colour))});
const vec3 WATER_SUN[2] = vec3[2](${each((w) => v3(w.sunlight))});
const vec3 WATER_VIEW[2] = vec3[2](${each((w) => v3(w.view))});
const vec4 WATER_LOOK[2] = vec4[2](${each((w) => `vec4(${[w.sight, ...w.caustics, w.silt].map(n).join(', ')})`)});`;
};

export interface Constants {
  rooms?: Box[];
  water?: Water;
  mirrors?: number[];
  horizon?: number;
  /** Reads the probes from the compact texture alone: three textures fewer, for the materials. */
  packed?: boolean;
  /** Asks rays rather than shadow maps, in the native program that has them: see render/rtx. */
  traced?: boolean;
}

/** Functions of the level read by every pass. */
export function hooks(c: Hooks, k: Constants = {}): string {
  const rooms = k.rooms ?? [];
  return /* glsl */ `
const float HORIZON = ${n(k.horizon ?? 1)};
const float MIRROR0 = ${n(k.mirrors?.[0] ?? 0)}, MIRROR1 = ${n(k.mirrors?.[1] ?? -999)};
${bodies(k.water)}
${c.header ?? ''}
int zone(vec3 p) {
  ${c.zone ?? zones(rooms)}
}
float opening(vec3 p) {
  ${c.opening ?? 'return 0.;'}
}
int probeZone(vec3 p) {
  ${c.probeZone ?? 'return zone(p);'}
}
vec3 inward(vec3 p, float margin) {
  ${c.inward ?? 'return p;'}
}
bool underFloor(vec3 p) {
  ${c.underFloor ?? 'return false;'}
}
bool covered(vec3 p, vec3 n) {
  ${c.covered ?? 'return false;'}
}
float nook(vec3 p) {
  ${c.nook ?? 'return 0.;'}
}
void box(int z, out vec3 a, out vec3 b) {
  ${c.box ?? boxes(rooms)}
}
int water(vec3 p) {
  ${c.water ?? 'return 1;'}
}
float threshold(vec3 p) {
  ${c.threshold ?? 'return water(p) == 2 ? -1e3 : 1e3;'}
}
vec3 sunFilter(vec3 p, float blur) {
  ${c.sunFilter ?? 'return vec3(1.);'}
}
vec3 sunFilterFine(vec3 p, vec2 px) {
  ${c.sunFilterFine ?? 'return sunFilter(p, .004);'}
}
float canopy(vec3 p, float blur) {
  ${c.canopy ?? 'return 1.;'}
}
// what a floor or a deck lets through between W, on the water, and p, which its light reaches
float bounce(vec3 p, vec3 W) {
  ${c.bounce ?? 'return 1.;'}
}
${c.windows ? `#define WINDOWS\nvec4 windows(vec3 p, vec3 R, float spread) {\n  ${c.windows}\n}` : ''}
// an edge (pool, low wall) stops the light of fires placed on the other side
float barrier(vec3 p, vec3 l) {
  ${c.barrier ?? 'return 1.;'}
}
`;
}

/** Wear of the level, read by the material recipes. */
export const wear = (c: Hooks) => /* glsl */ `
float puddles(vec3 p) {
  ${c.puddles ?? 'return -1.;'}
}
float dampness(vec3 p) {
  ${c.dampness ?? 'return 0.;'}
}
float moss(vec3 p) {
  ${c.moss ?? 'return 0.;'}
}
float litter(vec3 p) {
  ${c.litter ?? 'return 0.;'}
}
float dust(vec3 p) {
  ${c.dust ?? 'return 1.;'}
}
float wear(vec3 p) {
  ${c.wear ?? 'return 0.;'}
}
`;

/** What the rays of the indirect light see. */
export const rayHooks = (c: Hooks) => /* glsl */ `
vec3 dome(float y) {
  float u = 1. - max(y, 0.);
  return uSkyZen + (uSkyHor - uSkyZen) * u * u * u;
}
vec3 dome(vec3 d) {
  return dome(d.y) + glowWide(d);
}
vec3 skyRay(vec3 d) {
  ${c.skyRay ?? 'return dome(d) * (d.y < 0. ? .18 : 1.);'}
}
bool rayStop(vec3 O, vec3 d, float t, out vec3 L) {
  L = vec3(0.);
  ${c.rayStop ?? 'return false;'}
}
vec3 transmit(vec3 O, vec3 d, float t) {
  ${c.transmit ?? 'return vec3(1.);'}
}
`;
