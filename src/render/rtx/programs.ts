import { PACKING } from '../rtgi';
import { buffer, textureLines, type Block, type Resource } from './block';
import type { Op } from './link';

/** Side of the map of the patches of sun: see findPatches. */
export const CELLS = 256;
const LEVELS = Math.log2(CELLS);
/** The memory of the directions is updated one slice in so many. */
export const LEARNING = 4;
/** Directions a place of the level keeps in memory, to send its rays where the light comes from. */
export const BINS = 64;
const RINGS = 8,
  SLICES = BINS / RINGS;
/** Rays towards a direction of this memory: the middle of each. */
const AIMS = Array.from({ length: BINS }, (_, b) => {
  const y = (((b / SLICES) | 0) + 0.5) / (RINGS / 2) - 1,
    f = (((b % SLICES) + 0.5) * 2 * Math.PI) / SLICES,
    r = Math.sqrt(1 - y * y);
  return `vec3(${[r * Math.cos(f), y, r * Math.sin(f)].map((v) => v.toFixed(5)).join(', ')})`;
});
/** What casts a shadow, in the masks of the scene: some materials do not, the level answers for them. */
export const SHADOWS = 2;
/** Roughness of the highlight the reflections are found for, between that of a waxed floor and that of worn metal. */
export const POLISH = 0.35;
/** What a pixel keeps, in pairs of whole numbers: its light, where it comes from, what it mirrors, what hides from it. */
export const KEPT = 4;
/** Smoothing passes: each one looks twice as far as the one before. */
export const SMOOTHINGS = 5;

/** Uniforms of the rays alone, added to those the engine shares between its shaders. */
export const OWN = /* glsl */ `
uniform mat4 uView, uViewBack, uViewBefore; // world to screen, the way back, and world to the previous screen
uniform mat4 uFromSun;
uniform vec3 uEye, uEyeBefore, uAhead;
uniform ivec2 uSize;
uniform ivec3 uGIN;
uniform uint uDraw; // number of the image, for the random draws
uniform int uBand; // first line of the part of the image being computed
uniform float uKeep; // images the memory holds
uniform float uLampGap[8]; // nothing blocks a lamp nearer than this
uniform vec4 uT;
uniform float uT2;
`;

const HEAD = /* glsl */ `#version 460
#extension GL_EXT_ray_query : require
layout(local_size_x = 8, local_size_y = 8) in;
`;

/** Rays into the triangles of the level and of its moving parts. */
const RAYS = /* glsl */ `
struct Hit {
  float t;
  vec3 n; // turned towards the ray
  vec3 albedo;
  bool leaf;
  uint i; // the triangle, the place in it, and how its part is turned
  vec2 b;
  mat3 M;
};
uint seed;
float draw() {
  seed = pcg(seed);
  return float(seed >> 8) / 16777216.;
}
// each part of the scene has its triangles after those of the previous one, the opaque ones first
uint triangle(uint part, uint geometry, uint i) {
  return uParts[part].x + geometry * uParts[part].y + i;
}
bool sendRay(vec3 O, vec3 d, float reach, uint flags, out Hit h) {
  rayQueryEXT q;
  rayQueryInitializeEXT(q, uWorld, flags, 0xffu, O, 0., d, reach);
  // foliage lets rays through at random, according to its density
  while (rayQueryProceedEXT(q)) {
    uint i = triangle(uint(rayQueryGetIntersectionInstanceCustomIndexEXT(q, false)),
      uint(rayQueryGetIntersectionGeometryIndexEXT(q, false)), uint(rayQueryGetIntersectionPrimitiveIndexEXT(q, false)));
    if (pcg(seed ^ i * 2654435769u) >> 24 >= uTints[i] >> 24) rayQueryConfirmIntersectionEXT(q);
  }
  if (rayQueryGetIntersectionTypeEXT(q, true) == gl_RayQueryCommittedIntersectionNoneEXT) return false;
  uint i = triangle(uint(rayQueryGetIntersectionInstanceCustomIndexEXT(q, true)),
    uint(rayQueryGetIntersectionGeometryIndexEXT(q, true)), uint(rayQueryGetIntersectionPrimitiveIndexEXT(q, true)));
  uint k = i * 9u, c = uTints[i];
  vec3 a = vec3(uCorners[k], uCorners[k + 1u], uCorners[k + 2u]),
    n = vec3(uCorners[k + 6u], uCorners[k + 7u], uCorners[k + 8u]) - a;
  mat3 M = mat3(rayQueryGetIntersectionObjectToWorldEXT(q, true));
  n = normalize(cross(M * (vec3(uCorners[k + 3u], uCorners[k + 4u], uCorners[k + 5u]) - a), M * n));
  h.t = rayQueryGetIntersectionTEXT(q, true);
  h.n = dot(n, d) > 0. ? -n : n;
  h.albedo = vec3(c & 255u, c >> 8 & 255u, c >> 16 & 255u) / 255.;
  h.leaf = c >> 24 > 0u;
  h.i = i;
  h.b = rayQueryGetIntersectionBarycentricsEXT(q, true);
  h.M = M;
  return true;
}
vec3 cornerNormal(uint i) {
  uint v = uNormals[i];
  return octD(vec2(v & 0xffffu, v >> 16) / 65535. * 2. - 1.);
}
// normal of a rounded shape, on the side of the one of its triangle
vec3 roundNormal(Hit h) {
  uint k = h.i * 3u;
  vec3 n = h.M * (cornerNormal(k) * (1. - h.b.x - h.b.y) + cornerNormal(k + 1u) * h.b.x + cornerNormal(k + 2u) * h.b.y);
  if (dot(n, n) < 1e-9) return h.n;
  n = normalize(n);
  if (dot(n, h.n) < 0.) n = -n;
  return dot(n, h.n) < .5 ? h.n : n;
}
bool blocked(vec3 p, vec3 d, float reach) {
  rayQueryEXT q;
  rayQueryInitializeEXT(q, uWorld, gl_RayFlagsTerminateOnFirstHitEXT, ${SHADOWS}u, p, .001, d, reach);
  while (rayQueryProceedEXT(q)) {
    uint i = triangle(uint(rayQueryGetIntersectionInstanceCustomIndexEXT(q, false)),
      uint(rayQueryGetIntersectionGeometryIndexEXT(q, false)), uint(rayQueryGetIntersectionPrimitiveIndexEXT(q, false)));
    if (pcg(seed ^ i * 2654435769u) >> 24 >= uTints[i] >> 24) rayQueryConfirmIntersectionEXT(q);
  }
  return rayQueryGetIntersectionTypeEXT(q, true) != gl_RayQueryCommittedIntersectionNoneEXT;
}
void around(vec3 n, out vec3 X, out vec3 Y) {
  X = normalize(abs(n.y) < .9 ? cross(n, vec3(0., 1., 0.)) : cross(n, vec3(1., 0., 0.)));
  Y = cross(n, X);
}
`;

/** Image kept between two passes: what a pixel sees, and where. */
const GEO = /* glsl */ `
// distance along the view, normal; 0: nothing there
uvec2 packPlace(float z, vec3 n) {
  uvec2 e = uvec2(round((octE(n) * .5 + .5) * 65535.));
  return uvec2(floatBitsToUint(z), e.x | e.y << 16);
}
vec3 placeNormal(uvec2 g) {
  return octD(vec2(g.y & 0xffffu, g.y >> 16) / 65535. * 2. - 1.);
}
vec3 rayOf(vec2 px) {
  vec4 q = uViewBack * vec4((px + .5) / vec2(uSize) * 2. - 1., .5, 1.);
  return normalize(q.xyz / q.w - uEye);
}
vec3 placeOf(ivec2 px, float z) {
  vec3 d = rayOf(vec2(px));
  return uEye + d * (z / dot(d, uAhead));
}
int at(ivec2 p) {
  return p.x + p.y * uSize.x;
}
vec4 half4(uvec2 v) {
  return vec4(unpackHalf2x16(v.x), unpackHalf2x16(v.y));
}
uvec2 toHalf4(vec4 v) {
  v = clamp(v, -6e4, 6e4);
  return uvec2(packHalf2x16(v.xy), packHalf2x16(v.zw));
}
// light and mirrored light of a pixel, where the light comes from, shares of the lamps and of the windows that reach it,
// and how much the first three still tremble
struct Pixel {
  vec3 light, mirrored, way;
  vec2 open_;
  vec3 doubt;
};
uint small(vec3 n) {
  uvec2 e = uvec2(round((octE(n) * .5 + .5) * 255.));
  return e.x | e.y << 8;
}
uvec4 packPixel(Pixel p) {
  uvec2 o = uvec2(clamp(p.open_, 0., 1.) * 255. + .5);
  uvec3 d = uvec3(clamp((log2(max(p.doubt, 1e-6)) + 20.) * 33., 0., 1023.));
  return uvec4(packLight(max(p.light, 1e-6)), packLight(max(p.mirrored, 1e-6)), small(p.way) | o.x << 16 | o.y << 24,
    d.x | d.y << 10 | d.z << 20);
}
Pixel unpackPixel(uvec4 v) {
  Pixel p;
  p.light = unpackLight(v.x);
  p.mirrored = unpackLight(v.y);
  p.way = octD(vec2(v.z & 255u, v.z >> 8 & 255u) / 255. * 2. - 1.);
  p.open_ = vec2(v.z >> 16 & 255u, v.z >> 24) / 255.;
  p.doubt = exp2(vec3(v.w & 1023u, v.w >> 10 & 1023u, v.w >> 20) / 33. - 20.);
  return p;
}
`;

/**
 * Patches of sun: a beam through a window lights a whole room from one square metre, which a ray sent at random almost
 * never meets. Rays from the sun find them, one per cell; the others then go straight to them.
 */
const PATCHES = /* glsl */ `
void main() {
  ivec2 c = ivec2(gl_GlobalInvocationID.xy);
  if (any(greaterThanEqual(c, ivec2(${CELLS})))) return;
  seed = pcg(uint(c.x) + pcg(uint(c.y) + pcg(uDraw)));
  vec2 u = (vec2(c) + vec2(draw(), draw())) / ${CELLS}. * 2. - 1.;
  vec4 a = uFromSun * vec4(u, -1., 1.), b = uFromSun * vec4(u, 1., 1.);
  vec3 O = a.xyz / a.w, d = normalize(b.xyz / b.w - O);
  Hit h;
  vec4 o = vec4(0.);
  if (uSunCol.g > 0. && sendRay(O, d, 1e4, 0u, h)) {
    vec3 P = O + d * h.t, Q = P - d * .05;
    bool lost = zone(Q) == 0 || (Q.y < uWaterY && water(Q) > 0);
    o = vec4(P, lost ? 0. : clamp(lum(sunFilter(Q, .06)), .02, 1.));
  }
  uPatches[c.x + c.y * ${CELLS}] = o;
}
`;
/** Where the levels of the sums start, after one another: 256², 128²… 1. */
const START = Array.from({ length: LEVELS + 1 }, (_, l) =>
  Array.from({ length: l }, (_, k) => (CELLS >> k) ** 2).reduce((a, b) => a + b, 0),
);
export const SUMS_LENGTH = START[LEVELS] + 1;
/**
 * The same map, then the sums of its cells four by four, up to one: enough to draw a patch according to the sun it lets
 * in. One pass per level.
 */
const sums = (l: number) =>
  l === 0
    ? /* glsl */ `
void main() {
  ivec2 c = ivec2(gl_GlobalInvocationID.xy);
  if (any(greaterThanEqual(c, ivec2(${CELLS})))) return;
  // around a patch, the edges of the opening also catch the sun and send it inside
  float w = uPatches[c.x + c.y * ${CELLS}].w, m = 0.;
  if (w <= 0.) for (int i = 0; i < 25; i++) {
    ivec2 e = clamp(c + ivec2(i % 5, i / 5) - 2, ivec2(0), ivec2(${CELLS - 1}));
    m = max(m, uPatches[e.x + e.y * ${CELLS}].w);
  }
  uSums[c.x + c.y * ${CELLS}] = max(w, m * .25);
}
`
    : /* glsl */ `
void main() {
  ivec2 c = ivec2(gl_GlobalInvocationID.xy);
  const int S = ${CELLS >> l}, F = ${START[l - 1]};
  if (any(greaterThanEqual(c, ivec2(S)))) return;
  int k = F + c.x * 2 + c.y * 2 * S * 2;
  uSums[${START[l]} + c.x + c.y * S] = uSums[k] + uSums[k + 1] + uSums[k + S * 2] + uSums[k + S * 2 + 1];
}
`;

/**
 * Where the light comes from, learnt from the rays themselves: every cell of the grid of the probes keeps the mean light
 * found in each of its directions. Rings of equal height, cut into equal slices: every direction covers as much sky.
 */
const GUIDE = /* glsl */ `
const vec3 AIMS[${BINS}] = vec3[](${AIMS.join(', ')});
int cellOf(vec3 g) {
  ivec3 c = clamp(ivec3(floor(g)), ivec3(0), uGIN - 1);
  return (c.x + uGIN.x * (c.y + uGIN.y * c.z)) * ${BINS};
}
int binOf(vec3 d) {
  int r = clamp(int((d.y * .5 + .5) * ${RINGS}.), 0, ${RINGS - 1}), s = int(floor((atan(d.z, d.x) / 6.2831853 + 1.) * ${SLICES}.)) % ${SLICES};
  return r * ${SLICES} + s;
}
vec3 inBin(int b, vec2 u) {
  float y = (float(b / ${SLICES}) + u.x) / ${RINGS / 2}. - 1., f = (float(b % ${SLICES}) + u.y) * ${(2 * Math.PI) / SLICES}, r = sqrt(max(1. - y * y, 0.));
  return vec3(r * cos(f), y, r * sin(f));
}
`;
/** The rays of the last images, added to what each cell knows. A few slices of the grid at a time. */
const LEARN = /* glsl */ `
void main() {
  ivec3 c = ivec3(gl_GlobalInvocationID);
  c.z = c.z * ${LEARNING} + int(uDraw % ${LEARNING}u);
  if (any(greaterThanEqual(c, uGIN))) return;
  int k = (c.x + uGIN.x * (c.y + uGIN.y * c.z)) * ${BINS};
  float mean = 0., n = 0.;
  for (int b = k; b < k + ${BINS}; b++) if (uFound[b].y > 0u) {
    mean += float(uFound[b].x) / float(uFound[b].y);
    n++;
  }
  mean /= max(n, 1.);
  for (int b = k; b < k + ${BINS}; b++) {
    uvec2 f = uFound[b];
    // no direction is ever given up: a door may open there
    uGuide[b] = f.y > 0u ? max(float(f.x) / float(f.y), mean * .1) : mean * .5;
    if (f.y > 64u) uFound[b] = f / 2u;
  }
}
`;

/**
 * What each pixel receives from everything around it: one ray at random, one towards the sun that enters, each found by
 * the other as well. What they meet is lit by the sun, the lamps and the flashlight, with their shadows; further
 * bounces come from the probes.
 */
const GATHER = /* glsl */ `
${GUIDE}
// share of the rays sent to the sun that would leave towards this hit, per steradian
float towardsPatch(vec3 P, vec3 n, vec3 d, float t) {
  float all_ = uSums[${START[LEVELS]}];
  if (all_ <= 0.) return 0.;
  vec2 u = (uShadowM * vec4(P, 1.)).xy * .5 + .5;
  if (any(lessThan(u, vec2(0.))) || any(greaterThanEqual(u, vec2(1.)))) return 0.;
  ivec2 c = ivec2(u * ${CELLS}.);
  float cell = uShadowInfo.x / ${CELLS}.;
  return uSums[c.x + c.y * ${CELLS}] / (all_ * cell * cell) * abs(dot(n, uSunDir)) * t * t / max(abs(dot(n, d)), .02);
}
// a patch, drawn according to the sun it lets in
bool drawPatch(out vec3 P) {
  float u = draw() * uSums[${START[LEVELS]}];
  if (u <= 0.) return false;
  const int F[${LEVELS}] = int[](${START.slice(0, LEVELS).join(', ')});
  ivec2 c = ivec2(0);
  for (int l = ${LEVELS - 1}; l >= 0; l--) {
    c *= 2;
    int S = ${CELLS} >> l, i = 0, k = F[l] + c.x + c.y * S;
    vec4 w = vec4(uSums[k], uSums[k + 1], uSums[k + S], uSums[k + S + 1]);
    while (i < 3 && (u >= w[i] || w[i] <= 0.)) u -= w[i++];
    c += ivec2(i & 1, i >> 1);
  }
  vec4 p = uPatches[c.x + c.y * ${CELLS}];
  P = p.xyz;
  return dot(p, p) > 0.;
}
// one lamp among those that light a surface, drawn according to what it brings. all_: what they bring together;
// best: colour of the one drawn, for a brightness of one
int drawLamp(vec3 P, vec3 n, out float all_, out vec3 best) {
  int one = -1;
  all_ = 0.;
  best = vec3(0.);
  for (int i = 0; i < 8; i++) {
    if (uPtC[i].r <= 0.) continue;
    vec3 l = uPtP[i].xyz - P;
    float d2 = dot(l, l), dl = sqrt(d2), nl = dot(n, l) / dl;
    if (dl > abs(uPtP[i].w) || nl <= 0.) continue;
    vec3 c = uPtC[i] * (ptFall(d2, i) * barrier(P, uPtP[i].xyz) * nl / PI);
    float w = lum(c);
    all_ += w;
    if (draw() * all_ < w) {
      one = i;
      best = c / max(w, 1e-9);
    }
  }
  return one;
}
// light sent back towards O by what a ray meets. chance: that a ray sent to the sun finds the same point; gone: it left
// the room
vec3 meet(vec3 O, vec3 d, bool met, Hit h, out float chance, out bool gone) {
  chance = 0.;
  float t = met ? h.t : 1e4;
  vec3 L;
  // a door that the level describes by a plane is also here with its real thickness: a ray that leaves it from behind
  // this plane must not find its other side
  bool stopped = rayStop(O + d * .2, d, t - .2, L);
  gone = stopped || !met;
  if (!stopped) {
    if (!met) L = skyRay(d);
    else {
      vec3 P = O + d * t, n = h.n, Q = P + n * .004, E;
      gone = zone(Q) == 0;
      float cs = dot(n, uSunDir);
      if (h.leaf || cs > 0.) chance = towardsPatch(P, n, d, t);
      cs = h.leaf ? abs(cs) * .6 + .1 : cs;
      // outside, off the grid: the ground and the trees see the sky; a nook is still indoors
      if (nook(P) <= 0. && (any(lessThan(P, uGIMin - .3)) || any(greaterThan(P, uGIMin + 1. / uGIScale + .3)))) E =
        mix(uSkyZen, uSkyHor, .1 + .25 * (1. - abs(n.y))) * (.5 + .5 * n.y) * uT2;
      else E = giEval(giGet(P, n), n) * uT.w;
      // the sun, the lamps and the flashlight: one ray for the three, sent to one of them according to what it brings
      vec3 sun = cs > 0. ? uSunCol * sunFilter(P + n * .02, .01) * (cs / PI) : vec3(0.), torch = vec3(0.), lamp;
      vec3 l = uTorchPos - Q;
      if (uTorchCol.r > 0.) {
        float d2 = dot(l, l), dl = sqrt(d2), nl = dot(n, l) / dl;
        if (nl > 0.) torch = uTorchCol * (torchCone(dot(-l / dl, uTorchDir), l / dl) * nl / ((d2 + .5) * PI));
      }
      float wl;
      int one = drawLamp(P, n, wl, lamp);
      float ws = lum(sun), wt = lum(torch), all_ = ws + wl + wt, k = draw() * all_;
      if (all_ > 0.) {
        if (k < ws) {
          vec3 X, Y;
          around(uSunDir, X, Y);
          float a = draw() * 6.2831853, r = sqrt(draw()) * .0047, reach = ((uShadowM * vec4(Q, 1.)).z * .5 + .5) * uShadowInfo.y;
          l = normalize(uSunDir + X * (cos(a) * r) + Y * (sin(a) * r));
          if (reach <= 0. || !blocked(Q, l, reach)) E += sun * (all_ / ws);
        } else if (k < ws + wl) {
          l = uPtP[one].xyz - Q;
          float dl = length(l);
          E += lamp * (all_ * lampVis1(one, l / dl, dl));
        } else E += torch * (all_ / wt * torchVis1(Q));
      }
#ifdef SHIMMER
      float back = dot(n, vec3(uSunDir.x, -uSunDir.y, uSunDir.z));
      if (back > 0. && uSunDir.y > .03 && P.y > uWaterY) {
        vec3 W;
        float way;
        E += waterBounce(P + n * .05, vec2(-1.), W, way) * (back / PI);
      }
#endif
      L = h.albedo * E;
    }
  }
  L *= transmit(O, d, t);
  return any(isnan(L)) || any(isinf(L)) ? vec3(0.) : L;
}
void main() {
  ivec2 px = ivec2(gl_GlobalInvocationID.xy) + ivec2(0, uBand);
  if (any(greaterThanEqual(px, uSize))) return;
  int k = at(px);
  for (int i = 0; i < ${KEPT}; i++) uNew[k * ${KEPT} + i] = uvec2(0u);
  uGeo[k] = uvec2(0u);
  seed = pcg(uint(px.x) + pcg(uint(px.y) + pcg(uDraw)));
  vec3 d = rayOf(vec2(px));
  Hit h;
  // leaves are cut out in the image: the pixels between them would find their light in front of them
  if (!sendRay(uEye, d, 200., gl_RayFlagsCullNoOpaqueEXT, h)) return;
  vec3 P = uEye + d * h.t, n = roundNormal(h), Q = P + h.n * (.001 + .0006 * h.t), X, Y;
  uGeo[k] = packPlace(h.t * dot(d, uAhead), n);
  around(n, X, Y);
  // steps that fill the gaps from one image to the next, from a start of its own for each pixel
  uint own = pcg(uint(px.x) + pcg(uint(px.y)));
  vec2 u = vec2((own & 0xffffu) + uDraw * 49471u & 0xffffu, (own >> 16) + uDraw * 37345u & 0xffffu) / 65536.;
  float r = sqrt(u.x), f = 6.2831853 * u.y, chance;
  bool gone;
  vec3 o = normalize(X * (r * cos(f)) + Y * (r * sin(f)) + n * sqrt(max(1. - u.x, 1e-4))), E = vec3(0.), W = vec3(0.);
  // one ray in two goes where this place knows the light comes from
  float cell = 1. / (uGIScale.x * float(uGIN.x)), known[${BINS}], all_ = 0.;
  int here = cellOf((Q - uGIMin) / cell + vec3(draw(), draw(), draw()));
  for (int b = 0; b < ${BINS}; b++) all_ += known[b] = uGuide[here + b] * max(dot(AIMS[b], n) + .15, 0.);
  bool guided = all_ > 0. && (own + uDraw & 1u) == 0u;
  if (guided) {
    float w = draw() * all_;
    int b = 0;
    while (b < ${BINS - 1} && (w >= known[b] || known[b] <= 0.)) w -= known[b++];
    o = inBin(b, u);
  }
  float facing = dot(o, n);
  Hit m;
  if (facing > 0. && dot(o, h.n) > 0.) {
    bool met = sendRay(Q, o, 400., 0u, m);
    vec3 L = meet(Q, o, met, m, chance, gone);
    float mine = facing / PI;
    if (all_ > 0.) mine = (mine + known[binOf(o)] / all_ * ${(BINS / (4 * Math.PI)).toFixed(6)}) * .5;
    E = L * (facing / PI / (mine + chance));
    W = o * lum(E);
    if ((pcg(seed) & 15u) == 0u) {
      int b = here + binOf(o);
      atomicAdd(uFound[b].x, uint(min(lum(L), 60.) * 1024.));
      atomicAdd(uFound[b].y, 1u);
    }
  }
  // straight to the sun that enters the room
  vec3 S;
  if (drawPatch(S)) {
    vec3 l = S - Q;
    float t = length(l);
    l /= t;
    float c = dot(l, n);
    if (c > 0. && dot(l, h.n) > 0. && t > .02 && sendRay(Q, l, t * 1.01 + .03, 0u, m) && m.t > t * .985 - .03) {
      vec3 L = meet(Q, l, true, m, chance, gone);
      float other = c / PI;
      if (all_ > 0.) other = (other + known[binOf(l)] / all_ * ${(BINS / (4 * Math.PI)).toFixed(6)}) * .5;
      if (chance > 0.) {
        L *= c / PI / (other + chance);
        E += L;
        W += l * lum(L);
      }
    }
  }
  // a dot far brighter than anything the probes know of is chance, not light
  float usual = lum(giNear(Q).a) * 200. + 1e-3, held = min(1., usual / max(lum(E), 1e-6));
  uNew[k * ${KEPT}] = toHalf4(vec4(E * held, 0.));
  uNew[k * ${KEPT} + 1] = toHalf4(vec4(W * held, 0.));

  // does a lamp reach this place? Its flame is about 1 cm in radius: a shadow is sharp at the contact, softer further on
  vec3 best;
  int one = drawLamp(P, n, all_, best);
  float lit = 1.;
  if (one >= 0) {
    vec3 l = uPtP[one].xyz - Q;
    around(normalize(l), X, Y);
    float a = draw() * 6.2831853, r = sqrt(draw()) * .011;
    l += X * (cos(a) * r) + Y * (sin(a) * r);
    float dl = length(l);
    lit = lampVis1(one, l / dl, dl);
  }

  // what the surface mirrors, if it is half polished: a ray within its highlight, as the eye sees it
  const float A = ${(POLISH * POLISH).toFixed(4)};
  around(n, X, Y);
  own = pcg(own);
  u = vec2((own & 0xffffu) + uDraw * 49471u & 0xffffu, (own >> 16) + uDraw * 37345u & 0xffffu) / 65536.;
  vec3 v = vec3(-dot(d, X), -dot(d, Y), max(-dot(d, n), .02)), w = normalize(vec3(v.xy * A, v.z));
  float z = (1. - u.x) * (1. + w.z) - w.z, s = sqrt(clamp(1. - z * z, 0., 1.));
  f = 6.2831853 * u.y;
  w += vec3(s * cos(f), s * sin(f), z);
  w = normalize(vec3(w.xy * A, max(w.z, 1e-4)));
  v = 2. * dot(v, w) * w - v;
  o = normalize(X * v.x + Y * v.y + n * v.z);
  float below = dot(o, h.n);
  if (below < .01) o = normalize(o + h.n * (.02 - 2. * min(below, 0.)));
  bool met = sendRay(Q, o, 400., 0u, m);
  vec3 L = meet(Q, o, met, m, chance, gone);
  // damp floors draw the windows they mirror themselves: they only ask whether something stands in the way
  float seen = -1.;
#ifdef WINDOWS
  if (windows(P, o, 0.).a > .5) seen = gone ? 1. : 0.;
#endif
  uNew[k * ${KEPT} + 3] = toHalf4(vec4(lit, seen, 0., 0.));
  // the outdoors is held back in a mirror as it is through the windows
  if (gone) L *= zone(Q) == 0 ? .6 : mix(uOutdoorExposure, 1., .25);
  uNew[k * ${KEPT} + 2] = toHalf4(vec4(L * min(1., usual / max(lum(L), 1e-6)), 0.));
}
`;

/** Adds this image to the previous ones, found again where they showed the same place. */
const REMEMBER = /* glsl */ `
void main() {
  ivec2 px = ivec2(gl_GlobalInvocationID.xy);
  if (any(greaterThanEqual(px, uSize))) return;
  int k = at(px), kk = k * ${KEPT};
  uvec2 g = uGeo[k];
  for (int i = 0; i < ${KEPT}; i++) uSum[kk + i] = uvec2(0u);
  uMoments[k] = uvec2(0u);
  if (g.x == 0u) return;
  float z = uintBitsToFloat(g.x), sw = 0.;
  vec3 P = placeOf(px, z), n = placeNormal(g);
  vec4 now[${KEPT}], past[${KEPT}], m = vec4(0.);
  for (int i = 0; i < ${KEPT}; i++) {
    now[i] = half4(uNew[kk + i]);
    past[i] = vec4(0.);
  }
  vec4 q = uViewBefore * vec4(P, 1.);
  if (uKeep > 0. && q.w > 0.) {
    vec2 s = (q.xy / q.w * .5 + .5) * vec2(uSize) - .5;
    ivec2 b = ivec2(floor(s));
    vec2 f = s - vec2(b);
    // a slanted surface changes depth from one pixel to the next
    float slack = q.w * (.006 + .004 / max(abs(dot(n, normalize(P - uEye))), .06));
    for (int i = 0; i < 4; i++) {
      ivec2 c = b + ivec2(i & 1, i >> 1);
      if (any(lessThan(c, ivec2(0))) || any(greaterThanEqual(c, uSize))) continue;
      int j = at(c);
      uvec2 o = uGeoBefore[j];
      if (o.x == 0u || abs(uintBitsToFloat(o.x) - q.w) > slack || dot(placeNormal(o), n) < .9) continue;
      vec2 w2 = mix(1. - f, f, vec2(i & 1, i >> 1));
      float w = w2.x * w2.y + 1e-4;
      for (int l = 0; l < ${KEPT}; l++) past[l] += half4(uSumBefore[j * ${KEPT} + l]) * w;
      m += half4(uMomentsBefore[j]) * w;
      sw += w;
    }
  }
  // images held: the light stays on its surface, but a mirror changes as soon as the eye moves around it
  float turned = length(normalize(P - uEye) - normalize(P - uEyeBefore));
  vec2 held = vec2(0.), l = vec2(lum(now[0].rgb), lum(now[2].rgb));
  if (sw > .01) {
    // the flashlight turns away, a door shuts: when the neighbours all find four times less light than remembered, or
    // four times more, the memory halves at each image. A few rays only are not enough to tell
    float seen = 0., n2 = 0., was = lum(past[0].rgb) / sw;
    for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) {
      ivec2 e = px + ivec2(x, y) * 2;
      if (any(lessThan(e, ivec2(0))) || any(greaterThanEqual(e, uSize)) || uGeo[at(e)].x == 0u) continue;
      if (dot(placeNormal(uGeo[at(e)]), n) < .8) continue;
      seen += min(lum(half4(uNew[at(e) * ${KEPT}]).rgb), was * 16. + 1e-4);
      n2++;
    }
    seen /= max(n2, 1.);
    float changed = n2 > 20. ? smoothstep(.35, .2, min(seen, was) / max(max(seen, was), 1e-6)) : 0.;
    held = min(vec2(past[0].a, past[2].a) / sw, vec2(uKeep, min(uKeep, max(.08 / max(turned, 1e-5), 4.))));
    held *= 1. - .5 * changed;
    m /= sw;
    for (int i = 0; i < ${KEPT}; i++) past[i] /= sw;
  }
  vec2 a = 1. / (held + 1.);
  uSum[kk] = toHalf4(vec4(mix(past[0].rgb, now[0].rgb, a.x), held.x + 1.));
  // a lamp or a door that moves must not drag its shadow behind it
  vec2 open_ = sw > .01 ? past[3].xy : vec2(now[3].x, 1.);
  open_.x = mix(open_.x, now[3].x, max(a.x, .04));
  if (now[3].y >= 0.) open_.y = mix(open_.y, now[3].y, max(a.y, .04));
  uSum[kk + 1] = toHalf4(mix(past[1], now[1], a.x));
  uSum[kk + 3] = toHalf4(vec4(open_, 0., 0.));
  uSum[kk + 2] = toHalf4(vec4(mix(past[2].rgb, now[2].rgb, a.y), held.y + 1.));
  uMoments[k] = toHalf4(mix(m, vec4(l, l * l), a.xyxy));
}
`;
/** Before smoothing: how much each pixel still trembles, from its past or, when it has none, from its neighbours. */
const DOUBT = /* glsl */ `
void main() {
  ivec2 px = ivec2(gl_GlobalInvocationID.xy);
  if (any(greaterThanEqual(px, uSize))) return;
  int k = at(px), kk = k * ${KEPT};
  uvec2 g = uGeo[k];
  if (g.x == 0u) {
    uTo[k] = uvec4(0u);
    return;
  }
  vec4 v = half4(uSum[kk]), r = half4(uSum[kk + 2]), m = half4(uMoments[k]);
  vec3 way = half4(uSum[kk + 1]).xyz, n = placeNormal(g);
  vec2 open_ = half4(uSum[kk + 3]).xy, held = max(vec2(v.a, r.a), 1.), doubt = max(m.zw - m.xy * m.xy, 0.) / held,
    old = smoothstep(8., 40., held);
  // one ray in thousands meets something very bright: a dot that none of its neighbours has seen is chance, not light
  vec2 most = vec2(0.), mine = vec2(lum(v.rgb), lum(r.rgb));
  for (int i = 0; i < 9; i++) {
    ivec2 e = px + ivec2(i % 3, i / 3) - 1;
    if (i == 4 || any(lessThan(e, ivec2(0))) || any(greaterThanEqual(e, uSize))) continue;
    int j = at(e) * ${KEPT};
    most = max(most, vec2(lum(half4(uSum[j]).rgb), lum(half4(uSum[j + 2]).rgb)));
  }
  // a hole of one pixel in a roof really is brighter than what surrounds it
  most = zone(placeOf(px, uintBitsToFloat(g.x)) + n * .05) == 0 ? vec2(1.) : min(vec2(1.), (most + 1e-5) / max(mine, 1e-6));
  v.rgb *= most.x;
  way *= most.x;
  r.rgb *= most.y;
  doubt *= most * most;
  // a short past has not met the rare bright rays yet and believes itself sure: the neighbours know better
  if (min(old.x, old.y) < 1.) {
    float z = uintBitsToFloat(g.x), w = 1.;
    vec2 l = vec2(lum(v.rgb), lum(r.rgb)), a = l, a2 = l * l, co = open_;
    vec3 P = placeOf(px, z), c = v.rgb, cw = way, cr = r.rgb;
    for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) {
      ivec2 e = px + ivec2(x, y);
      if ((x == 0 && y == 0) || any(lessThan(e, ivec2(0))) || any(greaterThanEqual(e, uSize))) continue;
      int j = at(e);
      uvec2 o = uGeo[j];
      if (o.x == 0u || dot(placeNormal(o), n) < .9) continue;
      if (abs(dot(placeOf(e, uintBitsToFloat(o.x)) - P, n)) > .01 * z + .005) continue;
      j *= ${KEPT};
      vec3 s = half4(uSum[j]).rgb, t = half4(uSum[j + 2]).rgb;
      l = vec2(lum(s), lum(t));
      c += s;
      cw += half4(uSum[j + 1]).xyz;
      cr += t;
      co += half4(uSum[j + 3]).xy;
      a += l;
      a2 += l * l;
      w += 1.;
    }
    a /= w;
    doubt = mix(max(max(a2 / w - a * a, a * a * .25 / held), doubt), doubt, old);
    vec2 young = 1. - smoothstep(1., 5., held);
    v.rgb = mix(v.rgb, c / w, young.x);
    way = mix(way, cw / w, young.x);
    r.rgb = mix(r.rgb, cr / w, young.y);
    open_ = mix(open_, co / w, young);
  }
  uTo[k] = packPixel(Pixel(v.rgb, r.rgb, dot(way, way) > 0. ? normalize(way) : n, open_,
    sqrt(vec3(doubt, max(open_.x * (1. - open_.x), .002) / min(held.x, 24.)))));
}
`;
/** Averages pixels of the same surface, further apart at each pass, as long as their light is alike. */
const SMOOTH = (step: number) => /* glsl */ `
void main() {
  ivec2 px = ivec2(gl_GlobalInvocationID.xy);
  if (any(greaterThanEqual(px, uSize))) return;
  int k = at(px);
  uvec2 g = uGeo[k];
  if (g.x == 0u) {
    uTo[k] = uvec4(0u);
    return;
  }
  Pixel v = unpackPixel(uFrom[k]);
  float z = uintBitsToFloat(g.x), wn = 2., mine = lum(v.light);
  // for the light, the reflection and the lamps: brightness, how much it trembles, weight of the neighbours
  vec3 l = vec3(mine, lum(v.mirrored), v.open_.x), sw = vec3(1.), sv = v.doubt * v.doubt, near = v.doubt * 2.;
  vec3 n = placeNormal(g), P = placeOf(px, z), c = v.light, cr = v.mirrored, way = v.way * mine;
  vec2 open_ = v.open_;
  // the doubt itself trembles: read around
  for (int i = 0; i < 4; i++) {
    ivec2 e = px + ivec2(i < 2 ? i * 2 - 1 : 0, i < 2 ? 0 : i * 2 - 5);
    if (any(lessThan(e, ivec2(0))) || any(greaterThanEqual(e, uSize)) || uGeo[at(e)].x == 0u) continue;
    near += unpackPixel(uFrom[at(e)]).doubt;
    wn += 1.;
  }
  vec3 allowed = vec3(4., 4., 2.) * near / wn + vec3(1e-4 + l.xy * .01, .01);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    if (x == 0 && y == 0) continue;
    ivec2 e = px + ivec2(x, y) * ${step};
    if (any(lessThan(e, ivec2(0))) || any(greaterThanEqual(e, uSize))) continue;
    int j = at(e);
    uvec2 o = uGeo[j];
    if (o.x == 0u) continue;
    vec3 on = placeNormal(o), D = placeOf(e, uintBitsToFloat(o.x)) - P;
    float alike = pow(max(dot(on, n), 0.), 32.);
    if (alike < .001) continue;
    Pixel u = unpackPixel(uFrom[j]);
    float ul = lum(u.light);
    // a rounded shape mirrors something else a little further on
    vec3 w = (x == 0 || y == 0 ? .5 : .25) * vec3(alike, alike * alike * alike, alike)
      * exp(-abs(dot(D, n)) / (.004 * z + .002) - abs(vec3(ul, lum(u.mirrored), u.open_.x) - l) / allowed);
    c += u.light * w.x;
    way += u.way * (ul * w.x);
    cr += u.mirrored * w.y;
    open_ += u.open_ * w.zy;
    sv += u.doubt * u.doubt * w * w;
    sw += w;
  }
  uTo[k] = packPixel(Pixel(c / sw.x, cr / sw.y, dot(way, way) > 0. ? normalize(way) : n, open_ / sw.zy, sqrt(sv) / sw));
}
`;
/** What the page receives, in four whole numbers: light, depth and normal, mirrored light, way and shares of a pixel. */
const SEND = /* glsl */ `
void main() {
  ivec2 px = ivec2(gl_GlobalInvocationID.xy);
  if (any(greaterThanEqual(px, uSize))) return;
  int k = at(px);
  uvec2 g = uGeo[k];
  uvec4 v = uFrom[k];
  if (g.x == 0u) {
    uSent[k] = uvec4(0u);
    return;
  }
  // a beam one pixel wide has no neighbour to share its light with: what is left of a dot stops here
  vec3 n = placeNormal(g);
  if (zone(placeOf(px, uintBitsToFloat(g.x)) + n * .05) != 0) {
    vec2 most = vec2(0.);
    for (int i = 0; i < 9; i++) {
      ivec2 e = px + ivec2(i % 3, i / 3) - 1;
      if (i == 4 || any(lessThan(e, ivec2(0))) || any(greaterThanEqual(e, uSize))) continue;
      uvec2 u = uFrom[at(e)].xy;
      most = max(most, vec2(lum(unpackLight(u.x)), lum(unpackLight(u.y))));
    }
    vec3 a = unpackLight(v.x), b = unpackLight(v.y);
    most = (most + 1e-5) / max(vec2(lum(a), lum(b)), 1e-6);
    if (most.x < 1.) v.x = packLight(max(a * most.x, 1e-6));
    if (most.y < 1.) v.y = packLight(max(b * most.y, 1e-6));
  }
  uSent[k] = uvec4(v.x, packHalf2x16(vec2(uintBitsToFloat(g.x), 0.)) & 0xffffu | small(n) << 16, v.yz);
}
`;

/** Every program, ready to be sent. */
export function programs(block: Block, repeats: (texture: string) => boolean): Op[] {
  const scene: Resource[] = [
      { name: 'uWorld', kind: 'scene', line: 'layout(set = 0, binding = #) uniform accelerationStructureEXT uWorld;' },
      buffer('uCorners', 'float'),
      buffer('uTints', 'uint'),
      buffer('uNormals', 'uint'),
      buffer('uParts', 'uvec2'),
    ],
    make = (name: string, main: string, resources: Resource[], rays = false): Op => {
      const list = [
          ...(rays ? scene : []),
          buffer('uGIP', 'uvec4'),
          ...resources,
          { name: 'sRepeat', kind: 'repeat', line: 'layout(set = 0, binding = #) uniform sampler sRepeat;' },
          { name: 'sClamp', kind: 'clamp', line: 'layout(set = 0, binding = #) uniform sampler sClamp;' },
        ] as Resource[],
        lines = list.map((r, i) => r.line.replace('#', String(i + 1))).join('\n');
      return {
        op: 'program',
        name,
        source: [
          HEAD,
          block.declare(0),
          lines,
          textureLines(block.textures, repeats, list.length + 1),
          PACKING,
          block.code,
          rays ? RAYS : 'bool blocked(vec3 p, vec3 d, float reach) { return false; }',
          GEO,
          main,
        ].join('\n'),
        binds: [
          { name: 'globals', kind: 'read' },
          ...list.map(({ name, kind }) => ({ name, kind })),
          ...block.textures.map((name) => ({ name, kind: 'texture' as const })),
        ],
      };
    },
    geo = buffer('uGeo', 'uvec2'),
    from = buffer('uFrom', 'uvec4'),
    to = buffer('uTo', 'uvec4', true);
  return [
    make('patches', PATCHES, [buffer('uPatches', 'vec4', true)], true),
    ...START.map((_, l) =>
      make(`sums${l}`, sums(l), [...(l ? [] : [buffer('uPatches', 'vec4')]), buffer('uSums', 'float', true)]),
    ),
    make(
      'gather',
      GATHER,
      [
        buffer('uPatches', 'vec4'),
        buffer('uSums', 'float'),
        buffer('uGuide', 'float'),
        buffer('uFound', 'uvec2', true),
        buffer('uNew', 'uvec2', true),
        buffer('uGeo', 'uvec2', true),
      ],
      true,
    ),
    make('learn', LEARN, [buffer('uFound', 'uvec2', true), buffer('uGuide', 'float', true)]),
    make('remember', REMEMBER, [
      geo,
      buffer('uNew', 'uvec2'),
      buffer('uGeoBefore', 'uvec2'),
      buffer('uSumBefore', 'uvec2'),
      buffer('uMomentsBefore', 'uvec2'),
      buffer('uSum', 'uvec2', true),
      buffer('uMoments', 'uvec2', true),
    ]),
    make('doubt', DOUBT, [geo, buffer('uSum', 'uvec2'), buffer('uMoments', 'uvec2'), to]),
    ...Array.from({ length: SMOOTHINGS }, (_, i) => make(`smooth${i}`, SMOOTH(1 << i), [geo, from, to])),
    make('send', SEND, [geo, from, buffer('uSent', 'uvec4', true)]),
  ];
}
export const SUM_LEVELS = START.map((_, l) => [`sums${l}`, CELLS >> l] as const);
