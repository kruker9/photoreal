import type { Hooks } from '../../level';
import { LAMPS } from '../lamps';
import { hooks, n, type Constants } from './hooks';
import { joined, SHIMMER } from '../shimmer';

/** Shadows read from maps, drawn from the sun, the flashlight, the lamps. */
const SUN_MAP = /* glsl */ `
// ---- sun shadow, variable penumbra ----
// the passes that read it dozens of times per pixel take the light copy; the others spare a texture
#ifdef LIGHT_SHADOW
#define SUN_MAP uShadowS
#else
#define SUN_MAP uShadow
#endif
float sunVis1(vec3 p) {
  vec3 q = (uShadowM * vec4(p, 1.)).xyz * .5 + .5;
  if (any(lessThan(q.xy, vec2(0.))) || any(greaterThan(q.xy, vec2(1.)))) return 1.;
  return step(q.z - .0008, textureLod(SUN_MAP, q.xy, 0.).r);
}
// in the air: the disc of the sun softens the shadow of the bars (radius in metres)
float sunVisJ(vec3 p, vec2 o) {
  vec3 q = (uShadowM * vec4(p, 1.)).xyz * .5 + .5;
  q.xy += o / uShadowInfo.x;
  if (any(lessThan(q.xy, vec2(0.))) || any(greaterThan(q.xy, vec2(1.)))) return 1.;
  return step(q.z - .0008, textureLod(SUN_MAP, q.xy, 0.).r);
}
`,
  SUN_SHADOW = /* glsl */ `
// A flat receiver is a plane in the shadow map as well: g is its slope there, and each reading is compared with the
// depth this plane has at the centre of the texel read. A few millimetres of margin are then enough, instead of ten
// centimetres under a low sun: pebbles keep their shadow, and penumbras do not darken their own floor.
// Positive: something hides the sun, that far away.
float sunBlocker(vec2 u, vec3 q, vec2 g) {
  vec2 c = (floor(u / uShadowInfo.z) + .5) * uShadowInfo.z;
  return q.z + dot(c - q.xy, g) - textureLod(uShadow, c, 0.).r;
}
float sunShadow(vec3 p, vec3 n, vec2 px) {
  // A face almost in line with the sun: it is so steep in the map that one reading out of two passes in front of what
  // covers it. It goes dark a little sooner than in reality. The ground stays lit to the end.
  float side = abs(n.y) > .9 ? 1. : smoothstep(.07, .24, dot(n, uSunDir));
  if (side <= 0. || covered(p, n)) return 0.;
  vec3 q = (uShadowM * vec4(p + n * .005 + uSunDir * .004, 1.)).xyz * .5 + .5;
  if (any(lessThan(q.xy, vec2(.002))) || any(greaterThan(q.xy, vec2(.998)))) return side;
  float W = uShadowInfo.x, D = uShadowInfo.y;
  vec3 X = vec3(uShadowM[0].x, uShadowM[1].x, uShadowM[2].x), Y = vec3(uShadowM[0].y, uShadowM[1].y, uShadowM[2].y);
  vec2 g = vec2(dot(n, X), dot(n, Y)) * (.5 * W * W / (max(dot(n, uSunDir), .04) * D));
  q.z -= .12 * uShadowInfo.z * (abs(g.x) + abs(g.y));
  float a = ign(px) * 6.2831853, s = 0.;
  if (uRefl > .5) {
    for (int i = 0; i < 8; i++) {
      float t = a + float(i) * 2.399963;
      s += step(sunBlocker(q.xy + vec2(cos(t), sin(t)) * sqrt((float(i) + .5) / 8.) * .045 / W, q, g), .006 / D);
    }
    return side * s / 8.;
  }
  // Two layers of obstacles, each with its penumbra: what nearly touches the surface (a plank, a pebble) and what is
  // far (a roof, a window). A single mean distance would jump from one to the other between neighbouring pixels, in a
  // weave. Each reading aims at a point of the disc of the sun, hidden if either layer stands in the way. The margin
  // grows with the radius: a curved or faceted surface leaves its plane.
  // c: obstacles whose penumbra reaches this point; seen: all those around.
  const float FAR = 4.;
  float b0 = 0., c0 = 0., seen0 = 0., b1 = 0., c1 = 0., seen1 = 0.;
  for (int i = 0; i < 14; i++) {
    float f = pow((float(i) + .5) / 14., 1.5) * .17, t = a + float(i) * 2.399963,
      e = sunBlocker(q.xy + vec2(cos(t), sin(t)) * (f / W), q, g) * D;
    if (e > .004 + .1 * f) {
      float k = step(f, e * .0078 + .02);
      if (e < FAR) {
        seen0 += 1.;
        b0 += e * k;
        c0 += k;
      } else {
        seen1 += 1.;
        b1 += e * k;
        c1 += k;
      }
    }
  }
  if (c0 + c1 < .5) return side;
  if (seen0 + seen1 > 13.5) return 0.;
  // The map only keeps the first surface: behind a roof, nothing tells whether there is a floor as well. If there is
  // one wherever it shows (floored), there is one there too: otherwise each hole of the roof would draw a ring of sun
  // under the floor.
  float tx = 1.05 * uShadowInfo.z * W, d1 = b1 / max(c1, 1.), last = c1 > .5 ? FAR : 1e9,
    floored = smoothstep(.35, .8, seen0 / max(14. - seen1, 1.)),
    r0 = max(b0 / max(c0, 1.) * .0052, tx * min(1., 5. / max(length(g) * D / W, 1.))), r1 = max(d1 * .0052, tx);
  bool under = c1 > .5 && underFloor(p);
  if (under) floored = 1.;
  for (int i = 0; i < 22; i++) {
    float u = sqrt((float(i) + .5) / 22.), t = a + 1.3 + float(i) * 2.399963, h = 0., e0 = 0.;
    vec2 d = vec2(cos(t), sin(t)) * (u / W);
    if (c0 > .5) {
      e0 = sunBlocker(q.xy + d * r0, q, g) * D;
      h = step(.004 + .1 * u * r0, e0) * step(e0, last);
    }
    if (c1 > .5 && h < .5) {
      // an obstacle at a slant goes from one layer to the other: at the distance u from the centre of the sun, it counts
      // as soon as it is far enough to cover that point
      float e = sunBlocker(q.xy + d * r1, q, g) * D, m = .004 + .1 * u * r1;
      if (e > max(m, min(FAR, .8 * u * d1))) h = 1.;
      else if (e > m || under) {
        if (c0 < .5) e0 = sunBlocker(q.xy + d * max(e * .0052, tx), q, g) * D;
        h = e0 > FAR ? floored : step(.004 + .1 * u * tx, e0);
      }
    }
    s += 1. - h;
  }
  return side * s / 22.;
}
`,
  BODY_SHADOW = /* glsl */ `
// shadow of the character: its own map, tight around them along the sun
uniform sampler2D uBodySh;
uniform mat4 uBodyM;
uniform float uBodyOn;
const float BSZ = 2.9, BSD = 60.;
float bodySun(vec3 p, vec3 n, vec2 px) {
  if (uBodyOn < .5) return 1.;
  vec3 q = (uBodyM * vec4(p + n * .006, 1.)).xyz * .5 + .5;
  if (any(lessThan(q.xy, vec2(.004))) || any(greaterThan(q.xy, vec2(.996)))) return 1.;
  float z = q.z - .003 / BSD, a = ign(px + 31.) * 6.2831853, b = 0., c = 0.;
  for (int i = 0; i < 8; i++) {
    float f = (float(i) + .5) / 8., t = a + float(i) * 2.399963;
    float d = textureLod(uBodySh, q.xy + vec2(cos(t), sin(t)) * sqrt(f) * .035, 0.).r;
    if (d < z) {
      b += d;
      c += 1.;
    }
  }
  if (c < .5) return 1.;
  b /= c;
  float pen = clamp((z - b) * BSD * .0052, .0025, .16) / BSZ, s = 0.;
  for (int i = 0; i < 12; i++) {
    float f = (float(i) + .5) / 12., t = a + 1.3 + float(i) * 2.399963;
    s += step(z, textureLod(uBodySh, q.xy + vec2(cos(t), sin(t)) * sqrt(f) * pen, 0.).r);
  }
  return s / 12.;
}
`,
  TORCH_SHADOW = /* glsl */ `
float torchDepth(vec2 u) {
  return textureLod(uTorchSh, vec2(min(u.x, .9995) * .5, u.y), 0.).r;
}
// Same principle as the sun, in perspective: a plane stays a plane there. The head of the lamp is 4 cm wide: its
// shadow is sharp at the contact and softens with the distance of what casts it. The camera sees 74 degrees, from
// 6 cm to 40 m.
float torchShadow(vec3 p, vec3 n, vec2 px) {
  n *= dot(n, uTorchPos - p) < 0. ? -1. : 1.;
  p += n * .004;
  vec4 q = uTorchM * vec4(p, 1.);
  if (q.w <= .07) return 0.;
  vec3 s = q.xyz / q.w * .5 + .5;
  if (any(lessThan(s.xy, vec2(0.))) || any(greaterThan(s.xy, vec2(1.)))) return 0.;
  // slope of the receiver, from two neighbours on its plane
  vec3 A = normalize(cross(n, abs(n.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), B = cross(n, A);
  vec4 qa = uTorchM * vec4(p + A * .02 * q.w, 1.), qb = uTorchM * vec4(p + B * .02 * q.w, 1.);
  vec3 da = qa.xyz / qa.w * .5 + .5 - s, db = qb.xyz / qb.w * .5 + .5 - s;
  float det = da.x * db.y - da.y * db.x;
  vec2 g = abs(det) < 1e-10 ? vec2(0.)
    : clamp(vec2(da.z * db.y - db.z * da.y, da.x * db.z - db.x * da.z) / det, -4., 4.);
  // depth of one metre here, width of the beam, side of the map
  float m = .0601 / (q.w * q.w), w = 1.507 * q.w, S = float(textureSize(uTorchSh, 0).y);
  float a = ign(px + 17.) * 6.2831853, b = 0., c = 0.;
  for (int i = 0; i < 5; i++) {
    float f = sqrt((float(i) + .5) / 5.) * .012, t = a + float(i) * 2.399963;
    vec2 u = (floor((s.xy + vec2(cos(t), sin(t)) * f) * S) + .5) / S;
    float d = torchDepth(u);
    if (d < s.z + dot(u - s.xy, g) - m * (.004 + .1 * f * w)) {
      b += .06 / max(1. - d * .9985, .0015);
      c += 1.;
    }
  }
  if (c < .5) return 1.;
  if (c > 4.5 && torchDepth(s.xy) < s.z - m * .02) return 0.;
  b /= c;
  float pen = clamp(.022 * max(q.w - b, 0.) / max(b, .05) / w, .0006, .014), v = 0.;
  for (int i = 0; i < 10; i++) {
    float f = sqrt((float(i) + .5) / 10.) * pen, t = a + 1.3 + float(i) * 2.399963;
    vec2 u = (floor((s.xy + vec2(cos(t), sin(t)) * f) * S) + .5) / S;
    v += step(s.z + dot(u - s.xy, g) - m * (.004 + .1 * f * w), torchDepth(u));
  }
  return v / 10.;
}
// the same in one reading, for the air and the reflections
float torchVis1(vec3 p) {
  vec4 q = uTorchM * vec4(p, 1.);
  vec3 s = q.xyz / q.w * .5 + .5;
  return step(s.z - .0001, torchDepth(s.xy));
}
`;
/** The same questions answered by a ray: see render/rtx. */
const TRACED = /* glsl */ `
// does anything that casts a shadow stand between p and the point at the distance far in direction d?
bool blocked(vec3 p, vec3 d, float far);
// like the map, only the volume it covers casts a shadow: the level answers for the rest, in sunFilter
float sunVis1(vec3 p) {
  float reach = ((uShadowM * vec4(p, 1.)).z * .5 + .5) * uShadowInfo.y;
  return reach > 0. && blocked(p, uSunDir, reach) ? 0. : 1.;
}
float sunVisJ(vec3 p, vec2 o) {
  return sunVis1(p + vec3(o.x, 0., o.y));
}
float lampVis1(int i, vec3 l, float dl) {
  return uPtP[i].w >= 0. && blocked(uPtP[i].xyz - l * dl, l, dl - max(uLampGap[i], .03)) ? 0. : 1.;
}
float torchVis1(vec3 p) {
  vec3 l = uTorchPos - p;
  float d = length(l);
  return blocked(p, l / d, d - .08) ? 0. : 1.;
}
`;

/**
 * GLSL library shared by every pass: noise, probes, sky, shadows, flashlight, water. The hooks of the level are
 * inserted here.
 */
export function common(c: Hooks = {}, constants: Constants = {}): string {
  const level = hooks(c, constants),
    { water, packed, traced } = constants,
    onWater = joined(water?.sheets ?? [])
      .map(([x0, z0, x1, z1]) => `p.x > ${n(x0)} && p.x < ${n(x1)} && p.z > ${n(z0)} && p.z < ${n(z1)}`)
      .join(' || ');
  return /* glsl */ `
precision highp float;
precision highp sampler3D;
precision highp sampler2DArray;
#define PI 3.14159265
uniform float uTime, uFrame, uRefl, uClipY, uWaterY, uWet;
uniform vec2 uRes;
uniform vec3 uSunDir, uSunCol, uSkyZen, uSkyHor, uMoonDir;
uniform float uNight;
${traced ? '' : 'uniform sampler2D uShadow, uShadowS;'}
uniform mat4 uShadowM;
uniform vec3 uShadowInfo; // size m, depth m, texel
${packed ? '' : 'uniform sampler3D uGI0, uGI1, uGI2;'}
uniform vec3 uGIMin, uGISpan, uGIScale;
${traced ? '' : 'uniform samplerCube uEnv;'}
uniform vec3 uEnvPos;
uniform vec3 uTorchPos, uTorchDir, uTorchCol, uBouncePos, uBounceCol, uBounceN;
${traced ? '' : 'uniform sampler2D uTorchSh;'}
uniform mat4 uTorchM;
uniform vec4 uCaps[32];
uniform float uCapN;
uniform vec4 uRip[8];
uniform sampler2D uNoise;
uniform vec4 uPtP[8];
uniform float uPtS[8]; // how gentle each lamp is right against it, in m²
uniform int uVeiled; // one bit per point light: behind paper or frosted glass
uniform vec3 uPtC[8];
uniform float uBulb;
// fires and lanterns: position + range (negative: no halo in the air and no body shadow), colour; glare of the bulbs
float sat(float x) {
  return clamp(x, 0., 1.);
}
vec3 sat(vec3 x) {
  return clamp(x, 0., 1.);
}
float lum(vec3 c) {
  return dot(c, vec3(.2126, .7152, .0722));
}
// golden-ratio steps from one image to the next: their average over time leaves no pattern
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))) + .61803399 * mod(uFrame, 512.));
}
// second dimension, independent of the first
float ign2(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(.00583715, .06711056))) + .41421356 * mod(uFrame, 512.));
}
vec4 h42(vec2 p) {
  vec4 q = fract(p.xyxy * vec4(.1031, .1030, .0973, .1099));
  q += dot(q, q.wzxy + 33.33);
  return fract((q.xxyz + q.yzzw) * q.zywx);
}
float h12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// ---- SH1 probes ----
// compact: see the last pass of rtgi.ts
${
  traced
    ? `#define GI_SIZE uGIN
#define giTexel(c) uGIP[(c).x + uGIN.x * ((c).y + uGIN.y * (c).z)]`
    : `uniform highp usampler3D uGIP;
#define GI_SIZE textureSize(uGIP, 0)
#define giTexel(c) texelFetch(uGIP, c, 0)`
}
struct Gi {
  vec3 a;
  mat3 b;
};
vec4 gi8(uint v) {
  return (vec4(uvec4(v) >> uvec4(0u, 8u, 16u, 24u) & 255u) - 128.) / 127.;
}
void giAdd(inout Gi g, uvec4 t, float w) {
  vec3 a = vec3(uvec3(t.x) >> uvec3(0u, 9u, 18u) & 511u) * (exp2(float(t.x >> 27u) - 24.) * w);
  vec4 y = gi8(t.y), z = gi8(t.z);
  g.a += a;
  g.b += mat3(y.xyz * a.r, vec3(y.w, z.xy) * a.g, vec3(z.zw, (float(t.w & 255u) - 128.) / 127.) * a.b);
}
// the light around a point, walls or not
Gi giNear(vec3 p) {
  Gi r;
  ${
    packed
      ? `vec3 sz = vec3(GI_SIZE), g = clamp((p - uGIMin) * uGIScale * sz, vec3(0.), max(sz - 1.001, 0.)),
    b = floor(g), f = g - b;
  r.a = vec3(0.);
  r.b = mat3(0.);
  for (int c = 0; c < 8; c++) {
    vec3 e = vec3(float(c & 1), float(c >> 1 & 1), float(c >> 2 & 1)), k = mix(1. - f, f, e);
    float w = k.x * k.y * k.z;
    if (w > .001) giAdd(r, giTexel(ivec3(b + e)), w);
  }`
      : `vec3 q = clamp((p - uGIMin) * uGIScale + uGISpan, uGISpan, 1. - uGISpan);
  vec4 A = textureLod(uGI0, q, 0.), B = textureLod(uGI1, q, 0.), C = textureLod(uGI2, q, 0.);
  r.a = vec3(A.x, B.x, C.x);
  r.b = mat3(A.yzw, B.yzw, C.yzw);`
  }
  return r;
}
// what it sends towards n, over pi
vec3 giRaw(vec3 p, vec3 n, float sharp) {
  Gi g = giNear(p);
  vec3 r;
  for (int i = 0; i < 3; i++) {
    float c0 = max(g.a[i], 1e-6);
    vec3 c1 = g.b[i];
    float l = length(c1);
    float k = min(l / c0 * sharp, .98);
    vec3 d = c1 / max(l, 1e-6);
    float u = max(.5 + .5 * dot(d, n), 1e-5), pw = 1. + 2. * k, aa = (1. - k) / (1. + k);
    r[i] = c0 * (aa + (1. - aa) * (pw + 1.) * pow(u, pw));
  }
  return r;
}
// ---- level: what the game says about the place (see Hooks in level.ts) ----
uniform float uOutdoorExposure; // exposure of the outdoors seen from inside, like a photographer recovering the windows (1: no correction)
uniform float uIndoorExposure; // the other way round, the rooms seen from outside: otherwise an open door is a black hole
${level}
// careful read for surfaces: only clear probes count, and above all those in front of the surface
uniform float uGIK;
Gi giGet(vec3 p, vec3 n) {
  {
    vec3 q = (p - uGIMin) * uGIScale, e = max(-q, q - 1.) / uGIScale;
    float far = max(max(e.x, e.y), e.z);
    if (far > .6 && nook(p) <= 0.) {
      Gi s;
      vec3 h = mix(uSkyZen, uSkyHor, .45), u = h * .72, b = h * .12 + uSunCol * max(uSunDir.y, 0.) * .016;
      s.a = (u + b) * .5;
      vec3 w = (u - b) * .25;
      s.b = mat3(vec3(0., w.r, 0.), vec3(0., w.g, 0.), vec3(0., w.b, 0.));
      return s;
    }
  }
  ivec3 sz = GI_SIZE;
  vec3 P = p + n * .3, o = p + n * .05;
  int zo = zone(o);
  if (zo > 0) P = inward(P, .32);
  float cell = 1. / (uGIScale.x * float(sz.x));
  vec3 g = clamp((P - uGIMin) / cell, vec3(0.), max(vec3(sz) - 1.001, 0.)), b = floor(g), f = g - b;
  Gi r;
  r.a = vec3(0.);
  r.b = mat3(0.);
  float sw = 0., ps = opening(o);
  for (int c = 0; c < 8; c++) {
    vec3 e = vec3(float(c & 1), float(c >> 1 & 1), float(c >> 2 & 1)), k = mix(1. - f, f, e);
    float w = k.x * k.y * k.z;
    if (w < .001) continue;
    uvec4 t = giTexel(ivec3(b + e));
    if ((t.w >> 8 & 1u) == 0u) continue;
    vec3 d = uGIMin + (b + e) * cell - o;
    if (probeZone(d + o) != zo) {
      w *= ps;
      if (w < .001) continue;
    }
    float s = dot(d, n) * inversesqrt(dot(d, d) + 1e-6) * .5 + .5;
    w *= s * s + .02;
    giAdd(r, t, w);
    sw += w;
  }
  if (sw > 1e-6) {
    r.a /= sw;
    r.b *= 1. / sw;
  } else r = giNear(zo > 0 ? inward(P, .72) : P);
  float ql = nook(p);
  if (ql > 0.) {
    ql = exp2(-1.1 * ql);
    r.a *= ql;
    r.b *= ql;
  }
  return r;
}
// light received in direction n: linear and exact for wide light, tightened for concentrated light
vec3 giEval(Gi g, vec3 n) {
  vec3 r;
  for (int i = 0; i < 3; i++) {
    float c0 = max(g.a[i], 1e-6);
    vec3 c1 = g.b[i];
    float l = length(c1), k = min(l / c0, .98), dt = dot(c1, n), u = max(.5 + .5 * dt / max(l, 1e-6), 1e-5),
      pw = 1. + 2. * k, aa = (1. - k) / (1. + k);
    r[i] = mix(max(c0 + 2. * dt, 0.), c0 * (aa + (1. - aa) * (pw + 1.) * pow(u, pw)), sat((k - .5) * 3.8));
  }
  return r;
}
vec3 giE(vec3 p, vec3 ng, vec3 n) {
  return giEval(giGet(p, ng), n) * uGIK;
}

// ---- sky ----
// what is left of the sun low in the sky, on its side, before it rises and after it sets
uniform vec3 uGlow;
uniform vec2 uGlowDir; // horizontal direction of the sun
float towardsGlow(vec3 d) {
  return max(.5 + .5 * dot(d.xz, uGlowDir) / (length(d.xz) + 1e-4), 0.);
}
vec3 glow(vec3 d) {
  return uGlow * exp(-max(d.y, 0.) * 6.5) * pow(towardsGlow(d), 5.);
}
// the same, as a wall turned towards it receives it, lit clouds included
vec3 glowWide(vec3 d) {
  float m = towardsGlow(d), y = max(d.y, 0.);
  return uGlow * (exp(-y * 6.5) * pow(m, 5.) + .45 * (1. - .6 * y) * pow(m, 1.5));
}
// light of the sun scattered by the haze around it, brighter without a step up to the edge of its disc
float aureole(float s) {
  float t = sqrt(max(2. - 2. * s, 0.)) * 57.29578;
  return .9 / (1. + pow(t / 1.7, 1.7));
}
// the sky without the disc of the sun
vec3 airSky(vec3 d) {
  float u = max(d.y, 0.);
  vec3 c = mix(uSkyZen, uSkyHor, pow(1. - u, 4.)) * mix(1., .2, uNight);
  float s = max(dot(d, uSunDir), 0.);
  c += glow(d) + uSunCol * mix(aureole(s), pow(s, 6.) * .004 + pow(s, 48.) * .014, uNight);
  if (uNight > .01) {
    float m = max(dot(d, uMoonDir), 0.);
    c += uNight * vec3(.75, .85, 1.) * (smoothstep(.99988, .99992, m) * 5. + pow(m, 700.) * .16 + pow(m, 40.) * .012);
  }
  return c;
}
vec3 clearSky(vec3 d) {
  // in a reflection, the disc is wider and softer: waves spread it
  return airSky(d) + uSunCol * smoothstep(.99985, .99996, dot(d, uSunDir)) * 60. * step(uNight, .5);
}
// the same, with the treeline and the hills: for reflections, which do not see the valley
vec3 sky(vec3 d) {
  vec3 c = clearSky(d);
  float a = atan(d.z, d.x);
  float hz = HORIZON * (.045 + .05 * texture(uNoise, vec2(a * .35, .3)).r + .03 * texture(uNoise, vec2(a * 2.1, .6)).g);
  vec3 far = mix(uSkyHor * .42 + uSunCol * .012, uSkyHor * .16, .45) * vec3(.72, .85, .72) * mix(1., .3, uNight);
  c = mix(c, far, smoothstep(hz + .006, hz - .006, d.y));
  c = mix(c, far * .7, smoothstep(.02, -.06, d.y));
  return c;
}

// evening mist: the air turns blue and lighter with distance, golden on the sun side
uniform vec4 uMist;
vec3 mist(vec3 c, vec3 p) {
  vec3 v = p - cameraPosition;
  float d = length(v);
  v /= d;
  vec3 t = exp(-d * uMist.x * vec3(.80, 1., 1.30));
  float m = max(dot(v, uSunDir), 0.), k = uMist.y;
  vec3 h = mix(uSkyHor, uSkyZen, .30) * .74 + uSunCol * (pow(m, 6.) * .026 + pow(m, 40.) * .05) * (1. - uNight * .8);
  h *= 1. - .58 * uNight; // at night the haze darkens faster than the sky, or the hills would glow in front of it
  float bas = exp(-max(p.y - uWaterY, 0.) * .045) * smoothstep(60., 420., d);
  t *= 1. - uMist.z * bas;
  return c * t + h * k * (1. - t);
}

${traced ? TRACED : SUN_MAP}// share of the sun that reaches a disc of radius r: six readings in a spiral for a surface seen up close (j: angle
// and first step, at random), a single one if j.x < 0
float sunVisR(vec3 p, vec2 j, float r) {
  if (j.x < 0.) return sunVisJ(p, vec2(0.));
  float s = 0.;
  for (int i = 0; i < 6; i++) {
    float a = j.x + float(i) * 2.399963;
    s += sunVisJ(p, vec2(cos(a), sin(a)) * sqrt((float(i) + j.y) / 6.) * r);
  }
  return s / 6.;
}
// The woods around are not in the shadow map: their crowns lay long shadows on the grass, away from the sun, pierced
// with patches of light.
float woodShade(vec3 p) {
  float hs = length(uSunDir.xz) + 1e-3, k = clamp(uSunDir.y / hs, .16, 1.2);
  vec2 h = uSunDir.xz / hs, q = vec2(dot(p.xz, vec2(-h.y, h.x)), dot(p.xz, h) * k);
  return mix(.03, 1., smoothstep(.50, .62, texture(uNoise, q * .023 + .31).r * .70 + texture(uNoise, q * .17).g
    * .30));
}
${traced ? '' : SUN_SHADOW}// shadow of the players' bodies: computed capsules
float bodyShadowT(vec3 p, vec3 l, float tm) {
  float s = 1.;
  int n = int(uCapN);
  for (int i = 0; i < n; i += 2) {
    vec4 A = uCaps[i], B = uCaps[i + 1];
    vec3 ba = B.xyz - A.xyz, oa = p - A.xyz;
    float bl = dot(ba, l), bb = dot(ba, ba), oad = dot(oa, l), oab = dot(oa, ba);
    float dn = bb - bl * bl;
    float u = clamp((oab - oad * bl) / max(dn, 1e-4), 0., 1.);
    float t = max(u * bl - oad, 0.);
    u = clamp((oab + t * bl) / bb, 0., 1.);
    vec3 c = A.xyz + ba * u;
    t = dot(c - p, l);
    if (t < .02 || t > tm) continue;
    float d = length(p + l * t - c);
    float w = .012 + t * .02;
    s *= smoothstep(-w, w, d - mix(A.w, B.w, u));
    if (s < .01) return 0.;
  }
  return s;
}

${traced ? '' : BODY_SHADOW}// Rooms and outdoors are exposed on their own: under water one fades into the other over the ten metres before the
// opening, otherwise the bottom of the pool ends there on a sharp edge
float drownedExposure(vec3 p) {
  return mix(uOutdoorExposure, uIndoorExposure, smoothstep(0., 10., threshold(p)));
}
// Reads a mirror at u, moved by d by the relief of the surface. The move shrinks near the edges: beyond them, the last
// pixel would stretch into a stripe.
vec2 nudge(vec2 u, vec2 d) {
  vec2 t = abs(d) / (max(min(u, 1. - u), 0.) + 1e-4);
  t *= t;
  return clamp(u + d * pow(1. + t * t, vec2(-.25)), .002, .998);
}
float ptFall(float d2, int i) {
  float r = uPtP[i].w, q = d2 / (r * r);
  q = sat(1. - q * q);
  return q * q / (d2 + uPtS[i]);
}
${traced ? '' : LAMPS}
float ggx(float nh, float a) {
  float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.;
  return a2 / (PI * d * d);
}
float vis(float nl, float nv, float a) {
  float k = a * .5 + .0001;
  return .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k));
}
vec3 brdfSpec(vec3 N, vec3 V, vec3 L, vec3 F0, float ro) {
  vec3 H = normalize(L + V);
  float a = max(ro * ro, .0025);
  float nl = sat(dot(N, L)), nv = max(dot(N, V), 1e-3), nh = sat(dot(N, H)), lh = sat(dot(L, H));
  vec3 F = F0 + (1. - F0) * pow(1. - lh, 5.);
  return F * min(ggx(nh, a), 400.) * vis(nl, nv, a);
}
vec3 envBRDF(vec3 F0, float ro, float nv) {
  vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04);
  vec4 r = ro * c0 + c1;
  float a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y;
  vec2 ab = vec2(-1.04, 1.04) * a + r.zw;
  return F0 * ab.x + ab.y;
}

// ---- flashlight ----
${traced ? '' : TORCH_SHADOW}${water && water.shimmer !== 0 ? '#define SHIMMER\n' + SHIMMER(onWater, !c.bounce && !traced, !traced) : ''}
// profile of a real reflector lamp: oval off-centre hot spot, soft corona, filament rings, crisp cut at the edge
const float TORCH = .64; // tangent of the half-angle of the beam
float torchCone(float c, vec3 l) {
  if (c < .81) return 0.;
  vec3 R = normalize(cross(uTorchDir, vec3(0., 1., .0007))), U = cross(R, uTorchDir);
  vec2 p = -vec2(dot(l, R), dot(l, U)) / (c * TORCH);
  float x = length(p);
  if (x > 1.12) return 0.;
  vec2 h = mat2(.94, .34, -.34, .94) * (p - vec2(.06, -.08));
  float hot = exp(-dot(h, h * vec2(22., 38.))), body = .8 * exp(-pow(x / .37, 2.1))
    +.2 * (1. - .5 * smoothstep(.55, .88, x)), a = atan(p.y, p.x);
  float ring = 1. + .06 * sin(x * 34. + .8) * smoothstep(.12, .4, x) + .045 * sin(a * 3. + x * 7.) * smoothstep(.1,
    .5, x) + .03 * sin(a * 7. - x * 19.) * smoothstep(.3, .7, x);
  return (body + hot * .12) * ring * smoothstep(1.07, .74, x);
}

// ---- water ---- water of an indoor pool: eleven smooth swells from 2.4 m to 30 cm (wave vector, pulsation, slope),
// some areas calmer than others. Returns the slope, standard deviation 1
uniform vec4 uWaves;
const vec4 OND[11] = vec4[11](vec4(2.344, 1.166, 2.534, 0.423), vec4(-3.154, 0.708, 2.815, 0.423),
  vec4(2.367, -3.212, 3.128, 0.423), vec4(0.162, 4.924, 3.476, 0.486), vec4(-4.671, -3.895, 3.862, 0.486),
  vec4(7.501, 0.335, 4.291, 0.486), vec4(-3.840, 8.437, 4.768, 0.486), vec4(-1.100, -11.391, 5.298, 0.360),
  vec4(7.966, 11.669, 5.886, 0.360), vec4(-17.382, -1.446, 6.540, 0.360), vec4(18.550, -10.936, 7.267, 0.360));
vec2 swell(vec2 p, float t) {
  // open water: each swell has its own gusts, otherwise the crests line up to the horizon
  bool open = water(vec3(p.x, uWaterY - .01, p.y)) == 2;
  vec2 g = vec2(0.), q = p + (textureLod(uNoise, p * .037 + t * .0005, 5.).rg - .5) * (open ? 5. : uWaves.x);
  vec4 k = textureLod(uNoise, p * (open ? .0127 : .031) + t * .0011, 4.);
  k = mix(vec4(1.), open ? .15 + 1.7 * k : vec4(.4 + 1.2 * k.r), uWaves.w);
  for (int i = 0; i < 11; i++) {
    vec4 o = OND[i];
    g += o.xy * inversesqrt(dot(o.xy, o.xy)) * o.w * k[i & 3] * cos(dot(o.xy, q) - o.z * uWaves.y * t + float(i) * 1.7);
  }
  return g;
}
vec2 ripples(vec2 p) {
  vec2 n = vec2(0.);
  for (int i = 0; i < 8; i++) {
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if (age < 0. || age > 3. || r.w <= 0.) continue;
    vec2 d = p - r.xy;
    float l = length(d);
    float x = l - age * .62;
    n += d / max(l, .03) * cos(x * 38.) * exp(-x * x * 46.) * exp(-age * 1.7) * r.w / (1. + l * 1.4);
  }
  return n;
}
// chop: seven ripples from 27 to 6 cm, where the draught from broken panes touches the water. They are what cuts the
// reflections of lights into crisp glints. fp: size of the pixel on the water, finer ripples fade out
uniform vec2 uFri;
const vec4 FRI[7] = vec4[7](vec4(21.87, 7.96, 7.57, 0.682), vec4(-27.64, 11.45, 8.59, 0.682),
  vec4(16.09, -34.51, 9.72, 0.629), vec4(14.53, 46.10, 10.98, 0.551), vec4(-54.41, -31.42, 12.59, 0.446),
  vec4(78.64, -17.44, 14.39, 0.341), vec4(-60.06, 85.78, 16.67, 0.236));
vec2 chop(vec2 p, float t, float fp) {
  vec2 g = vec2(0.), q = p + (textureLod(uNoise, p * .11 + t * .0017, 4.).rg - .5) * .6;
  float f2 = fp * fp * .6;
  for (int i = 0; i < 7; i++) {
    vec4 o = FRI[i];
    float k2 = dot(o.xy, o.xy);
    g += o.xy * inversesqrt(k2) * o.w * exp2(-k2 * f2) * cos(dot(o.xy, q) - o.z * t + float(i) * 2.1);
  }
  return g * mix(1., .2 + 1.7 * smoothstep(.36, .66, textureLod(uNoise, p * .043 - t * .0021, 4.).g), uFri.y);
}
vec3 waterN(vec2 p, float amp, float fp) {
  vec2 g = (swell(p, uTime) * uWaves.z + chop(p, uTime, fp) * uFri.x) * amp + ripples(p) * .32;
  return normalize(vec3(g.x, 1., g.y));
}
float caustic(vec2 p, float t) {
  float a = texture(uNoise, p * .21 + vec2(t * .012, t * .007)).g,
    b = texture(uNoise, p * .24 - vec2(t * .009, -t * .011)).g;
  float c = 1. - abs(a - b) * 7.;
  return pow(sat(c), 5.);
}
`;
}
