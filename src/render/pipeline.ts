import * as T from 'three';
import { blit, FSV } from './textures';
import { toneUniforms } from './tones';

const HF = {
  type: T.HalfFloatType,
  format: T.RGBAFormat,
  minFilter: T.LinearFilter,
  magFilter: T.LinearFilter,
  depthBuffer: false,
} as const;
const rt = (w: number, h: number, o: any = {}) =>
  new T.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), { ...HF, ...o });
type U = Record<string, { value: any }>;
/** Header of the passes that read the scene back: positions recovered from depth. */
const HEAD = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tCol, tDep;
uniform mat4 uIVP, uPVP, uP, uIP;
uniform vec3 uCam;
uniform vec2 uPix;
float dep(vec2 u) {
  return textureLod(tDep, u, 0.).r;
}
vec3 wpos(vec2 u, float d) {
  vec4 q = uIVP * vec4(vec3(u, d) * 2. - 1., 1.);
  return q.xyz / q.w;
}
vec3 vpos(vec2 u, float d) {
  vec4 q = uIP * vec4(vec3(u, d) * 2. - 1., 1.);
  return q.xyz / q.w;
}
// half-resolution passes: the centre of their pixel falls exactly between four pixels of the image. Integers always pick
// the same one; rounding would alternate and draw stripes
ivec2 pixelAt(vec2 u) {
  return ivec2(u * vec2(textureSize(tDep, 0)) + .01);
}
vec2 centreOf(ivec2 c) {
  return (vec2(c) + .5) / vec2(textureSize(tDep, 0));
}
float depthAt(ivec2 c) {
  return texelFetch(tDep, clamp(c, ivec2(0), textureSize(tDep, 0) - 1), 0).r;
}
`;
/** Linear depth at half and eighth resolution: occlusion reads far without thrashing the cache. */
const LINZ = /* glsl */ `
uniform sampler2D tZ1;
uniform float uFirst;
void main() {
  float z;
  if (uFirst > .5) {
    ivec2 c = pixelAt(vUv);
    float d = depthAt(c);
    z = d >= 1. ? 500. : -vpos(centreOf(c), d).z;
  } else z = texelFetch(tZ1, ivec2(vUv * vec2(textureSize(tZ1, 0)) + .01), 0).r;
  gl_FragColor = vec4(z, 0., 0., 1.);
}
`;
const AO = /* glsl */ `
uniform sampler2D tZ1, tZ2;
// normal of the visible surface, in view space. Depth is linear across a plane on screen: on each axis, the side that extends best is the one that belongs to the same surface
vec3 normalAt(ivec2 c, float d, vec3 p) {
  const ivec2 x = ivec2(1, 0), y = ivec2(0, 1);
  vec4 h = vec4(depthAt(c - x), depthAt(c + x), depthAt(c - 2 * x), depthAt(c + 2 * x)),
    v = vec4(depthAt(c - y), depthAt(c + y), depthAt(c - 2 * y), depthAt(c + 2 * y));
  vec2 a = abs(2. * h.xy - h.zw - d), b = abs(2. * v.xy - v.zw - d);
  vec3 dx = a.x < a.y ? p - vpos(centreOf(c - x), h.x) : vpos(centreOf(c + x), h.y) - p,
    dy = b.x < b.y ? p - vpos(centreOf(c - y), v.x) : vpos(centreOf(c + y), v.y) - p;
  return normalize(cross(dx, dy));
}
vec3 vp(vec2 u, float z) {
  return vec3((u * 2. - 1. + vec2(uP[2][0], uP[2][1])) / vec2(uP[0][0], uP[1][1]), -1.) * z;
}
void main() {
  ivec2 c = pixelAt(vUv);
  float d = depthAt(c);
  if (d >= 1.) {
    gl_FragColor = vec4(1., 1., 0., 0.);
    return;
  }
  vec2 uv = centreOf(c);
  vec3 P = vpos(uv, d), V = normalize(-P), N = normalAt(c, d, P);
  float R = 1.15, pr = clamp(R * uP[1][1] * .5 / max(-P.z, .05), .006, .28);
  float n0 = ign(gl_FragCoord.xy), n1 = fract(n0 * 7.13 + .37);
  float asp = uPix.y / uPix.x;
  float vis = 0.;
  vec2 lim = uPix * 2.;
  for (int s = 0; s < 3; s++) {
    float ph = (float(s) + n0) * PI / 3.;
    vec2 o = vec2(cos(ph), sin(ph));
    vec3 D = vec3(o, 0.), oD = D - dot(D, V) * V, ax = normalize(cross(D, V));
    vec3 pN = N - ax * dot(N, ax);
    float pl = length(pN) + 1e-5;
    float cn = clamp(dot(pN, V) / pl, -1., 1.), n = sign(dot(oD, pN)) * acos(cn);
    float h0 = -1., h1 = -1.;
    for (int i = 0; i < 6; i++) {
      float t = (float(i) + n1) / 6.;
      t = t * t + .012;
      vec2 w = o * vec2(asp, 1.) * t * pr, u0 = uv - w, u1 = uv + w;
      float z0, z1;
      if (t * pr > .03) {
        z0 = textureLod(tZ2, u0, 0.).r;
        z1 = textureLod(tZ2, u1, 0.).r;
      } else {
        z0 = textureLod(tZ1, u0, 0.).r;
        z1 = textureLod(tZ1, u1, 0.).r;
      }
      vec3 A = vp(u0, z0) - P, B = vp(u1, z1) - P;
      float la = max(length(A), 1e-4), lb = max(length(B), 1e-4);
      if (all(greaterThan(u0, vec2(0.))) && all(lessThan(u0, vec2(1.)))) h0 =
        max(h0, mix(-1., dot(A / la, V), sat(1.35 - la / R * 1.35)));
      if (all(greaterThan(u1, vec2(0.))) && all(lessThan(u1, vec2(1.)))) h1 =
        max(h1, mix(-1., dot(B / lb, V), sat(1.35 - lb / R * 1.35)));
    }
    h0 = acos(clamp(h0, -1., 1.));
    h1 = acos(clamp(h1, -1., 1.));
    h0 = n + max(-h0 - n, -PI * .5);
    h1 = n + min(h1 - n, PI * .5);
    vis += pl * .25 * ((cn + 2. * h0 * sin(n) - cos(2. * h0 - n)) + (cn + 2. * h1 * sin(n) - cos(2. * h1 - n)));
  }
  vis = clamp(vis / 3., .03, 1.);
  gl_FragColor = vec4(vis, -P.z, 0., 1.);
}
`;
const VOL = /* glsl */ `
uniform float uFog, uAir, uHaze;
uniform vec4 uShafts; // around the sun: focus, strength; dust all around; blur, in metres
uniform float uShaftTint;
uniform vec2 uBg;
void main() {
  ivec2 c = pixelAt(vUv);
  float d = depthAt(c);
  vec3 W = wpos(centreOf(c), min(d, .99999));
  vec3 D = W - uCam;
  float L = length(D);
  D /= L;
  L = min(L, 58.);
  // the air stops at the surface of the water, even where the bottom shows
  float sheet = D.y < -1e-4 && uCam.y > uWaterY ? (uWaterY - uCam.y) / D.y : 1e9;
  if (sheet < L && water(uCam + D * sheet - vec3(0., .02, 0.)) > 0) L = sheet;
  float j = ign(gl_FragCoord.xy);
  float mu = dot(D, uSunDir);
  bool dh = zone(W) == 0 && zone(uCam) != 0;
  // outdoors, clear air only pales towards the sun: the dust of a room would lay a grey veil on the forest
  float g = uShafts.x, lobe = (1. - g * g) / (4. * PI * pow(1. + g * g - 2. * g * mu, 1.5)) * uShafts.y,
    ph = lobe + uShafts.z / (4. * PI), phOut = mix(lobe + uShafts.z * mix(.012, .0796, uNight), ph, uHaze);
  vec3 sun = mix(vec3(lum(uSunCol)), uSunCol, uShaftTint);
  vec3 S = vec3(0.);
  float T = 1.;
  const int N = 22;
  vec3 gi = vec3(0.);
  for (int i = 0; i < N; i++) {
    float f = (float(i) + j) / float(N);
    float t = L * f * (.35 + .65 * f);
    float dt = (L / float(N)) * (.35 + 1.3 * f);
    vec3 p = uCam + D * t;
    int zo = zone(p);
    bool o = zo == 0;
    float n = textureLod(uNoise, p.xz * .045 + vec2(uTime * .004, p.y * .05), 2.).g;
    float den = uFog * (o ? uAir : (.0015) * (.86 + .3 * smoothstep(.3, .75, n)) * (1.15 - .045 * p.y)
      * air(p));
    float ja = 6.2832 * fract(j * 5.37 + float(i) * .618), jr = sqrt(fract(j * 9.73 + float(i) * .755));
    vec3 li = sun * (o ? 1. - .8 * uNight : 1. + 6. * uNight)
      * (sunVisJ(p, vec2(cos(ja), sin(ja)) * jr * uShafts.w) * (o ? phOut : ph)) * sunFilter(p, mix(.045, .02, uHaze));
    if (!o) {
      if (i % 4 == 0) gi = giRaw(inward(p + D * dt * 1.5, .55), D, .3) * mix(uBg.x, uBg.y, uNight);
      li = (li + gi) * uIndoorExposure;
    } else li = (li + uSkyHor * mix(.05, .16 * mix(1., .3, uNight), uHaze)) * uOutdoorExposure;
    if (uTorchCol.r > 0.) {
      vec3 l = uTorchPos - p;
      float d2 = dot(l, l);
      l *= inversesqrt(d2);
      float c = torchCone(dot(-l, uTorchDir), l);
      if (c > .002) {
        li += uTorchCol * c * torchVis1(p) / (d2 + .6) * .055;
      }
    }
    // in front of the outdoors, the dust gets the same exposure as the outdoors
    if (dh && !o) li *= mix(mix(.18, .52, uHaze), 1., uOutdoorExposure);
    float a = den * dt;
    S += T * li * a;
    T *= exp(-a);
  }
  // halo of the fires: exact integral along the ray
  for (int i = 0; i < 8; i++) {
    if (uPtC[i].r <= 0. || uPtP[i].w < 0.) continue;
    vec3 q = uPtP[i].xyz - uCam;
    float b = dot(q, D), h = sqrt(max(dot(q, q) - b * b, .0025)), near = 1. - smoothstep(.15, .75, h / uPtP[i].w);
    S += uPtC[i] * (atan((L - b) / h) + atan(b / h)) / h * .0011 * uFog * near * near;
  }
  gl_FragColor = vec4(S, T);
}
`;
const COMP = /* glsl */ `
uniform sampler2D tAO, tVol;
uniform vec2 uHalf;
uniform float uAO, uDbg;
void main() {
  float d = dep(vUv);
  vec4 c = textureLod(tCol, vUv, 0.);
  float z = -vpos(vUv, d).z;
  vec2 h = vUv / uHalf - .5, b = floor(h), f = h - b;
  vec4 v = vec4(0.);
  float ao = 0., w = 0.;
  for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) {
    vec2 o = vec2(x, y), u = (b + o + .5) * uHalf;
    vec2 a = textureLod(tAO, u, 0.).rg;
    vec2 q = abs(o - f);
    float k = max(0., 1. - q.x * .5) * max(0., 1. - q.y * .5) * (1. / (.02 + abs(a.g - z) / max(z, .1) * 6.) + 1e-3);
    if (d >= 1.) k = 1.;
    ao += a.r * k;
    v += textureLod(tVol, u, 0.) * k;
    w += k;
  }
  ao /= w;
  v /= w;
  ao = mix(1., ao, uAO);
  vec3 mb = vec3(ao);
  if (d < 1.) c.rgb *= mix(vec3(1.), mb, c.a);
  vec3 r = c.rgb * v.a + v.rgb;
  if (uDbg > .5 && uDbg < 1.5) r = vec3(ao);
  if (uDbg > 1.5) r = v.rgb * 3.;
  gl_FragColor = vec4(r, 1.);
}
`;
const TAA = /* glsl */ `
uniform sampler2D tHist, tVel;
uniform vec2 uHp, uJit; // size of a pixel of the finished image; shift of this image, in pixels of the one drawn
uniform float uReset, uStill, uBeam;
vec3 yc(vec3 c) {
  return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25)));
}
vec3 cy(vec3 c) {
  return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z);
}
vec3 tm(vec3 c) {
  return c / (1. + max(c.r, max(c.g, c.b)));
}
vec3 it(vec3 c) {
  return c / max(1. - max(c.r, max(c.g, c.b)), 1e-4);
}
vec3 hist(vec2 uv) {
  vec2 s = uv / uHp, c = floor(s - .5) + .5, f = s - c, w0 = f * (-.5 + f * (1. - .5 * f)),
    w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f),
    w12 = w1 + w2, o = w2 / w12;
  vec2 a = (c - 1.) * uHp, b = (c + o) * uHp, e = (c + 2.) * uHp;
  vec3 r = textureLod(tHist, vec2(b.x, a.y), 0.).rgb * w12.x * w0.y + textureLod(tHist, vec2(a.x, b.y), 0.).rgb * w0.x
    * w12.y + textureLod(tHist, b, 0.).rgb * w12.x * w12.y + textureLod(tHist, vec2(e.x, b.y), 0.).rgb * w3.x * w12.y
    +textureLod(tHist, vec2(b.x, e.y), 0.).rgb * w12.x * w3.y;
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return max(r / w, 0.);
}
void main() {
  // long exposure: exact average, nothing moves
  if (uStill > 0.) {
    vec4 past = textureLod(tHist, vUv, 0.);
    gl_FragColor = vec4(it(mix(tm(past.rgb), tm(textureLod(tCol, vUv, 0.).rgb), uStill)), past.a);
    return;
  }
  // the finished image may have more pixels than the one drawn: each finds the nearest samples, wherever the shift of
  // this image has put them
  vec2 s = vUv / uPix - uJit, i0 = floor(s) + .5, at = i0 * uPix, off = i0 - s;
  vec3 m = vec3(0.), m2 = vec3(0.), c0 = vec3(0.);
  float ws = 0.;
  float dm = 1.;
  vec2 dv = vec2(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y) * uPix;
    vec3 c = yc(tm(textureLod(tCol, at + o, 0.).rgb));
    vec2 l = off + vec2(x, y);
    float w = exp(-2.3 * dot(l, l));
    c0 += c * w;
    ws += w;
    m += c;
    m2 += c * c;
    float d = dep(at + o);
    if (d < dm) {
      dm = d;
      dv = o;
    }
  }
  c0 /= ws;
  m /= 9.;
  vec3 sd = sqrt(max(m2 / 9. - m * m, 0.));
  vec4 q = uPVP * vec4(wpos(at + dv, dm), 1.);
  vec2 pu = q.xy / q.w * .5 + .5 - (at + dv + uJit * uPix) + vUv;
  vec4 bv = textureLod(tVel, at + dv, 0.);
  bool body = bv.b > .5;
  if (body) pu = vUv - bv.rg;
  vec2 vel = (vUv - pu) / uPix;
  float sp = length(vel);
  // kept in the opacity: the distance of the point, negative for something that moves
  float z = -vpos(at + dv, dm).z, me = body ? -1e4 : z;
  if (uReset > .5 || q.w <= 0. || pu.x < 0. || pu.y < 0. || pu.x > 1. || pu.y > 1.) {
    gl_FragColor = vec4(it(cy(c0)), me);
    return;
  }
  // has something nearer, or something that moves, just uncovered this point? Its past shows that thing, and would leave
  // copies of it behind a buoy or a post one walks past, or a ghost outline behind the arms
  float bare = 0.;
  if (!body) {
    float past = textureLod(tHist, pu, 0.).a, here = past / q.w;
    // how far apart both planes slid since the previous image, in pixels. At rest nothing is uncovered: a reed or a mast
    // finer than a pixel comes and goes with the shift of the image, and its past must stay
    vec4 q1 = uPVP * vec4(mix(uCam, wpos(at + dv, dm), here), 1.);
    float slid = length((q1.xy / max(q1.w, 1e-3) - q.xy / q.w) * .5 / uPix);
    bare = max(smoothstep(.1, .8, -past * 1e-4), (1. - smoothstep(.75, .9, here)) * smoothstep(.5, 1.5, slid));
    c0 = mix(c0, m, .6 * bare);
  }
  vec3 h = yc(tm(hist(pu)));
  float g = mix(mix(1.6, 1.05, sat(sp * .15)), .6, bare);
  // how far an even surface may stray from its neighbours: with a flashlight, a share of its light only, or the beam that
  // has left it would stay there as a grey disc
  vec3 e = sd * g + min(.0015, uBeam > .5 ? .15 * m.x : 1.) * (1. - bare), dl = h - m;
  float t = max(max(abs(dl.x / e.x), abs(dl.y / e.y)), abs(dl.z / e.z));
  if (t > 1.) h = m + dl / t;
  float a = mix(mix(.055, body ? .2 : .13, sat(sp * .06)), .9, bare);
  // a sample far from this pixel says little of it
  a *= mix(1., clamp(1.35 * exp(-2.3 * dot(off, off)), .12, 1.), step(uHp.x * 1.02, uPix.x));
  gl_FragColor = vec4(it(cy(mix(h, c0, a))), me);
}
`;
const DOWN = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tCol;
uniform vec2 uPix;
uniform float uK;
vec3 s(vec2 o) {
  vec3 c = textureLod(tCol, vUv + o * uPix, 0.).rgb;
  c = min(c, vec3(180.));
  return uK > .5 ? c / (1. + dot(c, vec3(.2126, .7152, .0722)) * .25) : c;
}
void main() {
  vec3 a = s(vec2(-1., -1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)) + s(vec2(1., 1.)), b = s(vec2(-2., -2.))
    +s(vec2(2., -2.)) + s(vec2(-2., 2.)) + s(vec2(2., 2.)), c = s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., 2.))
    +s(vec2(0., -2.)), d = s(vec2(0.));
  vec3 r = a * .125 + b * .03125 + c * .0625 + d * .125;
  if (uK > .5) r = r / max(1. - dot(r, vec3(.2126, .7152, .0722)) * .25, .02);
  gl_FragColor = vec4(r, 1.);
}
`;
const UP = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tCol, tLow;
uniform vec2 uPix;
uniform float uMix;
void main() {
  vec3 c = vec3(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    float w = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.);
    c += textureLod(tLow, vUv + vec2(x, y) * uPix, 0.).rgb * w;
  }
  gl_FragColor = vec4(mix(textureLod(tCol, vUv, 0.).rgb, c / 16., uMix), 1.);
}
`;
const EXPO = /* glsl */ `
uniform sampler2D tLow, tPrev, tFull;
uniform vec2 uSunUv;
uniform float uDt, uBias, uReset;
uniform vec4 uEye;
uniform vec3 uEyeB;
uniform vec4 uHeld; // outdoors held at its own exposure: that exposure, how much the eye is outdoors, exposure in use, 0 or 1
uniform vec2 uGive; // black room at night: stops beyond the ceiling before it gives in, and how far it does
void main() {
  float s = 0., w = 0., h1 = 0., h2 = 0., so = 0., wo = 0., o1 = 0., o2 = 0.;
  vec2 rb = vec2(1e-4);
  for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) {
    vec2 u = (vec2(x, y) + .5) / vec2(16., 9.);
    vec3 o = textureLod(tLow, u, 0.).rgb;
    float l = lum(o);
    vec2 c = u - vec2(.5, .45);
    float k = exp(-dot(c, c) * 3.5);
    rb += o.rb * k / max(l, 1e-4);
    if (uHeld.w > .5) {
      // a room is exposed for itself: what shows through its openings does not count
      float d = dep(u);
      vec3 W = wpos(u, min(d, .99999));
      if (d >= 1. || zone(W) == 0) {
        l /= max(uOutdoorExposure, 1e-4);
        so += log2(max(l, 1e-4)) * k;
        wo += k;
        if (d < 1.) {
          o1 += min(l, 60.) * k;
          o2 += min(l * l, 3600.) * k;
        }
        continue;
      }
      // still water mostly shows the outdoors too
      if (W.y < uWaterY + .03 && water(W - vec3(0., .05, 0.)) > 0) k *= .1;
    }
    float b = min(l, 60.);
    h1 += b * k;
    h2 += b * b * k;
    l = min(l, 2.2);
    s += log2(max(l, 1e-4)) * k;
    w += k;
  }
  w = max(w, 1e-4);
  float raw = -s / w * uEye.x - uEye.y,
    ev = clamp(raw, -3.2, uEye.z) + clamp(raw - uEye.z - uGive.x, 0., uGive.y);
  // a wall in the shade that fills the view: the fixed exposure gives in, and the white balance follows (blue channel)
  float shade = smoothstep(.4, 1.8, ev - uEyeB.y);
  ev = mix(ev, uEyeB.y, uEyeB.x * (1. - .55 * shade)) + uEye.w;
  // what the flashlight shows never burns
  if (uEyeB.z >= 0.) ev = min(ev, mix(9., log2(.32 * max(h1, 1e-3) / max(h2, 1e-5)), uEyeB.z));
  float room = ev, view = uHeld.x;
  if (uHeld.w > .5) {
    // outdoors, the eye barely gives in between a side in the sun and one in the shade, unless the shade fills the view
    float open_ = -so / max(wo, 1e-4) * uEye.x - uEye.y;
    if (wo > .5) view += (1. - uNight) * clamp((open_ - uHeld.x) * .72, -.3, 2.8);
    // the flashlight only counts for what it shows out there
    if (uEyeB.z >= 0.) view = min(view, mix(9., log2(.32 * max(o1, 1e-3) / max(o2, 1e-5)), uEyeB.z * uNight));
    // a room, or from outside something of it that fills the view
    float own = w / (w + wo);
    room = mix(view, ev, smoothstep(0., .2, own) * (1. - uHeld.y * (1. - smoothstep(.5, .85, own))));
    ev = uHeld.z;
  }
  if (gl_FragCoord.x > 1.) {
    gl_FragColor = vec4(room, view, 0., 0.);
    return;
  }
  float f = 0.;
  if (uSunUv.x > -.1 && uSunUv.x < 1.1 && uSunUv.y > -.1 && uSunUv.y < 1.1) {
    // share of the disc that shows, between the leaves and through the clouds
    for (int i = 0; i < 24; i++) {
      float r = sqrt((float(i) + .5) / 24.) * .0022 * uP[1][1], t = float(i) * 2.4;
      vec2 u = uSunUv + vec2(cos(t) * uPix.x / uPix.y, sin(t)) * r;
      f += sat(lum(textureLod(tFull, u, 0.).rgb) / max(lum(uSunCol) * uOutdoorExposure * 50., 1e-4))
        * step(0., u.x) * step(u.x, 1.) * step(0., u.y) * step(u.y, 1.);
    }
    f /= 24.;
  }
  vec4 p = textureLod(tPrev, vec2(.25, .5), 0.);
  float warmth = log2(rb.x / rb.y); // of the whole view, in stops of red over blue
  if (uReset > .5) {
    gl_FragColor = vec4(ev, f, shade, warmth);
    return;
  }
  float k = uHeld.w > .5 ? 1. : 1. - exp(-uDt * (ev < p.r ? 2.6 : 1.1));
  gl_FragColor = vec4(mix(p.r, ev, k), mix(p.g, f, 1. - exp(-uDt * 14.)), mix(p.b, shade, 1. - exp(-uDt * 1.6)),
    mix(p.a, warmth, 1. - exp(-uDt * .9)));
}
`;
/** Display curve in luminance and its exact inverse, shared by the exposure fusion and the last pass. */
const DSP = /* glsl */ `
vec3 dsp3(vec3 l) {
  vec3 x = l * .62;
  return pow(clamp((x * (2.62 * x + .018)) / (x * (2.43 * x + .60) + .125), 0., 1.), vec3(1. / 2.18));
}
float dsp(float l) {
  return dsp3(vec3(l)).x;
}
float inv(float y) {
  float f = pow(y, 2.18), a = 2.62 - 2.43 * f, b = .6 * f - .018;
  return (b + sqrt(max(b * b + .5 * a * f, 0.))) / (2. * a) / .62;
}
`;
// ---- local exposure: three exposures of the same image (shadows, middle, highlights) blended by scale, like a well-
// developed interior photograph ----
const FU1 =
  DSP +
  /* glsl */ `
uniform sampler2D tExpo;
uniform vec4 uFu;
uniform vec4 uEye;
uniform float uBias, uExposure, uBlackRoom;
void main() {
  float ev = textureLod(tExpo, vec2(.25, .5), 0.).r, l = lum(textureLod(tCol, vUv, 0.).rgb) * exp2(ev + uBias) * uExposure,
    beyond = smoothstep(.07, .92, ev - uEye.z - uEye.w);
  gl_FragColor = vec4(dsp3(l * vec3(exp2(-uFu.x), 1., exp2(uFu.y + uBlackRoom * beyond))), 1.);
}
`;
const FU2 = /* glsl */ `
uniform vec4 uFu;
void main() {
  vec3 d = textureLod(tCol, vUv, 0.).rgb - vec3(.5);
  vec3 w = exp(-.5 * d * d * uFu.w);
  gl_FragColor = vec4(w / (w.x + w.y + w.z + 1e-5), 1.);
}
`;
const FU3 = /* glsl */ `
uniform sampler2D tW, tA;
uniform float uMip, uBase;
void main() {
  vec3 e = textureLod(tCol, vUv, uMip).rgb, w = textureLod(tW, vUv, uMip).rgb;
  float a;
  if (uBase > .5) a = dot(e, w) / (w.x + w.y + w.z + 1e-5);
  else {
    vec3 l = e - textureLod(tCol, vUv, uMip + 1.).rgb;
    w *= abs(l) + 1e-5;
    a = textureLod(tA, vUv, 0.).g + dot(l, w) / (w.x + w.y + w.z + 1e-9);
  }
  gl_FragColor = vec4(e.y, a, e.x, 1.);
}
`;
const FINAL =
  DSP +
  /* glsl */ `
uniform sampler2D tFus;
uniform vec2 uFp;
uniform vec4 uFu;
// guided upsampling: the ratio between the image and its fused version is fitted over nine points, then applied to
// each pixel
float fus(vec2 uv, float l, float k_) {
  float y0 = dsp(l), mx = 0., my = 0., m2 = 0., mc = 0., md = 0., ws = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y);
    vec3 t = textureLod(tFus, uv + o * uFp, 0.).rgb;
    float w = exp(-1.02 * dot(o, o));
    mx += t.x * w;
    my += t.y * w;
    m2 += t.x * t.x * w;
    mc += t.x * t.y * w;
    md += t.z * w;
    ws += w;
  }
  mx /= ws;
  my /= ws;
  m2 /= ws;
  mc /= ws;
  float e = 2e-4, k = my / max(mx, .004), A = clamp((mc - mx * my + e * k) / (max(m2 - mx * mx, 0.) + e), .25 * k, k);
  float y = clamp(A * (y0 - mx) + my, .35 * k * y0, .985);
  y = max(y, y0 * mix(.95, .45, smoothstep(.10, .36, y0))); // the shadows keep their depth
  y = mix(y0, y, min(1., k_ * (1. + .45 * smoothstep(.0, .08, y0 - y))) * smoothstep(0., .03, y0));
  // a patch of sun is white all over in the middle exposure: its texture is that of the dark one
  float white = smoothstep(.8, .95, mx);
  if (white > 0.) {
    float mean = inv(md / ws) * exp2(uFu.x);
    y = mix(y, dsp(inv(mix(mx, my, min(1., k_ * 1.35))) * clamp(l / max(mean, 1e-4), .3, 1.3)), white);
  }
  return inv(y) / max(l, 1e-5);
}
uniform sampler2D tBloom, tExpo, tLow, tVel;
uniform vec2 uSunUv, uOut, uOs, uHp;
uniform float uBias, uLens, uBlur, uFade;
// see tones.ts
uniform vec4 uRods, uRodsB;
uniform vec4 uInShade; // white balance of a wall in the shade, share applied
uniform vec3 uBalance, uShade, uLift, uLights, uGlare, uHigh, uSunlit, uBlack, uTones, uToneA, uToneB, uToneC;
uniform vec2 uShoulder, uGamma, uSplit;
uniform float uExposure, uFuse, uKnee, uSat, uCurve;
uniform vec4 uHeld; // see EXPO
uniform vec2 uAutoBalance;
// last touch, on the displayed image: calmer browns, cool shadows, golden middle tones, lights almost white. A frank
// colour, stained glass or paint, keeps its brilliance
vec3 toned(vec3 o) {
  const vec3 Y = vec3(.299, .587, .114);
  float L = dot(o, Y), mx = max(o.r, max(o.g, o.b)), c = mx - min(o.r, min(o.g, o.b)), s = c / max(mx, 1e-3),
    h = c > 1e-3 ? (o.g - o.b) / c : 0., warm = step(o.g, o.r) * step(o.b, o.g);
  float brown = warm * max(smoothstep(.05, .28, h) * (1. - smoothstep(.9, 1.05, h)),
    .35 * (1. - smoothstep(0., .28, h)) * (1. - smoothstep(.35, .7, s)))
    * (1. - smoothstep(.74, .95, s) * smoothstep(.25, .5, L));
  float k = clamp(uTones.x * brown * (1. - smoothstep(.28, .46, L))
    + uTones.y * (1. - smoothstep(.05, .42, L)) * (1. - smoothstep(.62, .9, s) * (1. - brown)), 0., .92);
  float dark = 1. - smoothstep(.02, .40, L), light = smoothstep(.36, .56, L) * (1. - smoothstep(.66, .84, L)),
    white = smoothstep(.78, .95, L);
  vec3 r = mix(o, vec3(L), k);
  r *= mix(vec3(1.), uToneA * dark + uToneB * max(1. - dark - light - white, 0.) + uToneC * light
    + vec3(.985, 1., 1.09) * white, 1. - smoothstep(.55, .9, s) * (1. - brown));
  L = mix(L, 1. - (1. - L) * .66, smoothstep(.66, .92, L));
  return r * (L / max(dot(r, Y), 1e-4));
}
vec3 film(vec3 x) {
  x *= .62;
  return sat((x * (2.62 * x + .018)) / (x * (2.43 * x + .60) + .125));
}
vec3 tm(vec3 c) {
  return c / (1. + max(c.r, max(c.g, c.b)));
}
vec3 it(vec3 c) {
  return c / max(1. - max(c.r, max(c.g, c.b)), 1e-4);
}
vec3 sm(vec2 u) {
  return tm(textureLod(tCol, u, 0.).rgb);
}
// bicubic resampling: the centre stays pixel for pixel, the edges keep their bite
vec3 cub(vec2 uv) {
  vec2 s = uv / uHp, c = floor(s - .5) + .5, f = s - c, w0 = f * (-.5 + f * (1. - .5 * f)),
    w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f),
    w12 = w1 + w2, o = w2 / w12;
  vec2 a = (c - 1.) * uHp, b = (c + o) * uHp, e = (c + 2.) * uHp;
  vec3 m = sm(b), r = sm(vec2(b.x, a.y)) * w12.x * w0.y + sm(vec2(a.x, b.y)) * w0.x * w12.y + m * w12.x * w12.y
    +sm(vec2(e.x, b.y)) * w3.x * w12.y + sm(vec2(b.x, e.y)) * w12.x * w3.y;
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return clamp(r / w, 0., .99995);
}
void main() {
  vec2 p = vUv - .5;
  float asp = uOut.x / uOut.y;
  vec2 q = vec2(p.x * asp, p.y);
  float r2 = dot(q, q), rm = .25 * (asp * asp + 1.);
  vec2 uv = p * (1. + uLens * r2) / uOs + .5;
  float dp = dep(uv);
  vec4 h = uPVP * vec4(wpos(uv, dp), 1.);
  vec4 bv = textureLod(tVel, uv, 0.);
  vec2 vel = (bv.b > .5 ? bv.rg : uv - (h.xy / h.w * .5 + .5)) * uBlur;
  float vl = length(vel);
  if (vl > .03) vel *= .03 / vl;
  vec2 ca = p * (r2 / rm) * 2.2 / uOut;
  vec3 c;
  if (vl * uOut.x > 3.) {
    float j = ign(gl_FragCoord.xy) - .5;
    c = vec3(0.);
    for (int i = 0; i < 8; i++) c += sm(uv + vel * ((float(i) + .5 + j) / 8. - .5));
    c = it(c / 8.);
  }
  else {
    c = cub(uv);
    vec3 k = sm(uv);
    c.r += sm(uv + ca).r - k.r;
    c.b += sm(uv - ca).b - k.b;
    c = it(clamp(c, 0., .99995));
  }
  vec4 ex = textureLod(tExpo, vec2(.25, .5), 0.);
  float ev = exp2(ex.r + uBias);
  vec3 bl = textureLod(tBloom, uv, 0.).rgb;
  c = mix(c, bl, .045);
  // sun star and internal lens reflections
  vec3 glare = vec3(0.);
  if (ex.g > .002) {
    // glare: light scattered inside the eye and the lens. It falls with the square of the angle, crossed by fine rays that
    // no two directions share
    vec2 d = (uv - uSunUv) * 114.6 / vec2(uP[0][0], uP[1][1]);
    float t = length(d), a = atan(d.y, d.x) * .15915494,
      rays = pow(textureLod(uNoise, vec2(a, .37), 0.).r, 3.) * 1.2
        + pow(textureLod(uNoise, vec2(a * 4., .81), 0.).g, 5.) * 2.;
    glare = uSunCol * uOutdoorExposure * ev * uExposure * ex.g * mix(1., .25, uNight)
      * (.8 / (t * t + .5) * (1. + rays * 1.6 * smoothstep(.2, 1.2, t)) + .03 * exp(-t / 9.));
    glare *= 1. + 6. * step(lum(uSunCol) * uOutdoorExposure * 40., lum(c));
  }
  // night vision: below the threshold of the cones, the eye loses colour and drifts towards blue
  if (uRods.w > .01) {
    float l0 = lum(c), leaf = uRodsB.w * smoothstep(1.02, 1.25, c.g / max(max(c.r, c.b), 1e-5));
    c = mix(c, l0 * mix(uRods.rgb, vec3(.86, 1.02, 1.12), leaf), mix(uRods.w, min(uRods.w + .22, 1.), leaf)
      * (1. - smoothstep(.03, .3, l0)) * (1. - smoothstep(.85, 1.5, c.r / max(c.b, 1e-5))
      * smoothstep(uRodsB.x, uRodsB.y, l0 * ev) * smoothstep(uRodsB.z, uRodsB.z + .22, c.r / max(c.g, 1e-5))));
  }
  float inShade = ex.b * uInShade.w;
  c *= ev * mix(uBalance, uInShade.rgb, inShade) * uExposure;
  // under a light all of one colour, a camera catches up part of it: the blue comes back to the shadows
  float over = clamp(ex.a - uAutoBalance.x, 0., 2.) * uAutoBalance.y;
  c *= exp2(vec3(-.43, 0., .57) * over);
  float fuse = uFuse;
  if (uHeld.w > .5 && uHeld.y < 1.) {
    // the outdoors already has its own exposure: next to a dark room, it must not be lifted a second time
    // What lies just behind a wall, slates seen through the gaps of a roof, still belongs to the room.
    vec3 W = wpos(uv, min(dp, .99999));
    float open_ = dp >= 1. || zone(W) == 0 && zone(W + normalize(uCam - W) * 1.5) == 0 ? 1.
      : W.y < uWaterY + .1 ? 1. - smoothstep(0., 10., threshold(W)) : 0.;
    fuse *= 1. - open_ * (1. - uHeld.y) * (1. - uNight);
  }
  if (fuse > 0.) c *= fus(uv, lum(c), fuse);
  // grading: cool shadows, warm lights
  c = mix(c * mix(uShade, vec3(1.), .9 * inShade) + uLift, c * uLights, smoothstep(.02, uKnee, lum(c)));
  c = mix(vec3(lum(c)), c, uSat);
  c *= mix(1., .5, smoothstep(.4, 1.1, r2 / rm) * .7);
  // at night, a source too bright for the sensor whitens instead of turning pure yellow
  {
    float m = max(c.r, max(c.g, c.b));
    c = mix(c, vec3(m), uGlare.x * smoothstep(uGlare.y, uGlare.z, m));
  }
  {
    float l = lum(c);
    c *= mix(vec3(1.), uSunlit, max(uHigh.x * smoothstep(.35, 1.6, l), uHigh.y * smoothstep(.9, 2.6, l)));
    c /= 1. + uHigh.x * max(0., l - .8) * .42;
    c /= 1. + uHigh.z * max(0., l - .4);
    l = lum(c);
    c /= 1. + max(0., l - uShoulder.x) * uShoulder.y;
    // the sun itself is never held back: it whitens whatever stands in front
    c += glare;
  } // a sun patch seen from the shade keeps its texture and colour. Display curve: per colour (soft) mixed with the luminance curve, which keeps the golden tint of sun patches
  {
    float l = lum(c), f = film(vec3(l)).x;
    vec3 b = c * (f / max(l, 1e-5));
    float m = max(b.r, max(b.g, b.b));
    if (m > 1.) b = mix(vec3(f), b, (1. - f) / max(m - f, 1e-4));
    c = mix(film(c), b, uCurve * smoothstep(.12, .7, f));
  }
  c = pow(c, vec3(1. / uGamma.x));
  c = mix(c, c * c * (3. - 2. * c), uGamma.y);
  {
    float l = lum(c);
    c += uSplit.x * vec3(-.026, -.013, .002) * smoothstep(0., .07, l) * (1. - smoothstep(.26, .42, l))
      + uSplit.y * vec3(.06, .022, -.055) * smoothstep(.28, .48, l) * (1. - smoothstep(.62, .88, l));
  }
  c = max(c - uBlack, 0.);
  if (uTones.z > 0.) c = mix(c, toned(c), uTones.z);
  if (uLens > 0.) {
    vec2 o = abs(uv - .5);
    c *= smoothstep(.5, .494, max(o.x, o.y));
  }
  gl_FragColor = vec4(c * uFade, 1.);
}
`;
/** Last pass, at screen size: adaptive sharpening bounded by the neighbourhood, grain, rounded frame. */
const OUTP = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tCol;
uniform vec2 uOut;
uniform float uSharp, uGrain, uLens, uFr;
float h12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void main() {
  ivec2 i = ivec2(gl_FragCoord.xy), m = ivec2(uOut) - 1;
#define F(x,y) texelFetch(tCol,clamp(i+ivec2(x,y),ivec2(0),m),0).rgb
  vec3 e = F(0, 0), b = F(0, -1), d = F(-1, 0), f = F(1, 0), h = F(0, 1);
  vec3 mn = min(min(b, d), min(f, h)), mx = max(max(b, d), max(f, h));
  vec3 lo = mn / max(4. * mx, vec3(1e-4)), hi = (1. - mx) / min(4. * mn - 4., vec3(-1e-4));
  vec3 lr = max(-lo, hi);
  float lobe = max(-.1875, min(max(lr.r, max(lr.g, lr.b)), 0.)) * uSharp;
  vec3 c = (lobe * (b + d + f + h) + e) / (4. * lobe + 1.);
  vec2 g = gl_FragCoord.xy + mod(uFr, 61.) * vec2(37.3, 17.9);
  float gr = h12(g) + h12(g + 91.7) - 1.;
  c += gr * (uGrain * .024 * (1. - smoothstep(.15, 1., dot(c, vec3(.3, .6, .1))) * .75) + .002);
  float asp = uOut.x / uOut.y;
  vec2 q = abs(vUv - .5) * vec2(asp, 1.) - vec2(asp * .5, .5) + .052;
  float ed = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .04;
  c *= mix(1., smoothstep(.006, -.012, ed), step(.001, uLens));
  gl_FragColor = vec4(c, 1.);
}
`;
/** Passes that need neither the level nor the depth. */
const HEADLESS = new Set([DOWN, UP]);
/** Strength of the lens distortion. */
export const LENS = 0.085;
/** Margin rendered around the image so that the lens distortion never magnifies the centre. */
export const overscan = (asp: number, lens: number): [number, number] => [
  1 + LENS * lens * asp * asp * 0.25,
  1 + LENS * lens * 0.25,
];

/** Image settings, changeable at any time. */
export interface Settings {
  /** Share of the screen resolution: 0.62 fast, 1 native. */
  scale: number;
  occlusion: boolean;
  /** Light shafts and dust in the air. */
  air: boolean;
  reflections: boolean;
  /** Lens distortion and its rounded frame, motion blur, sharpness, grain: 1 = full strength, 0 = none. */
  lens: number;
  blur: number;
  sharpness: number;
  grain: number;
  /** Exposure correction, in stops. */
  exposure: number;
  /** Density of the air. */
  mist: number;
}
export const DEFAULT_SETTINGS: Settings = {
  scale: 1,
  occlusion: true,
  air: true,
  reflections: true,
  lens: 0,
  blur: 1,
  sharpness: 0.75,
  grain: 1,
  exposure: 0,
  mist: 1,
};

export type LookSettings = { outdoorAir?: number; haze?: number };

/**
 * From the raw scene to the final image: occlusion, air, temporal smoothing, bloom, local exposure, grading,
 * sharpness.
 */
export class Pipeline {
  vel!: T.WebGLRenderTarget;
  ldr!: T.WebGLRenderTarget;
  main!: T.WebGLRenderTarget;
  depth!: T.DepthTexture;
  ao!: T.WebGLRenderTarget;
  z1!: T.WebGLRenderTarget;
  z2!: T.WebGLRenderTarget;
  vol!: T.WebGLRenderTarget;
  comp!: T.WebGLRenderTarget;
  hist!: T.WebGLRenderTarget[];
  bloom!: T.WebGLRenderTarget[];
  up!: T.WebGLRenderTarget[];
  fuE!: T.WebGLRenderTarget;
  fuW!: T.WebGLRenderTarget;
  fuA!: T.WebGLRenderTarget[];
  /** A flashlight is lit, or was a moment ago: its beam must not linger. */
  beam = false;
  /** How much a sun patch keeps its golden tint, 0 to 1. */
  hu = 0.8;
  readonly tones = toneUniforms();
  /** Local blending of the exposures. */
  fu = { value: new T.Vector4(5.2, 0.8, 0.6, 25) };
  /** The exposure in use, then the one the view asks for: see `meter`. */
  expo = [0, 1].map(() => rt(2, 1, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, type: T.FloatType }));
  /** Planar mirrors, one per layer. */
  refl!: T.WebGLArrayRenderTarget;
  w = 0;
  h = 0;
  frame = 0;
  reset = 2;
  /** Dust in the air at this hour, 1 by day. */
  dust = 1;
  /** What the view asks for, in stops: the room, then the outdoors. Null until it has been measured. */
  asked: [number, number] | null = null;
  private measuring = false;
  /** Exact, but the page waits for the graphics card: for photographs and checks. */
  exact = false;
  /** Reads what the exposure pass has measured, a few images later unless it is needed at once. */
  private meter(from: T.WebGLRenderTarget) {
    if (!this.tones.uHeld.value.w) return;
    const out = new Float32Array(4),
      stops = Math.log2(this.tones.uExposure.value),
      done = () => {
        // a measure that failed is left out: kept, it would leave the image black for good
        if (Number.isFinite(out[0] + out[1] + stops)) this.asked = [out[0] + stops, out[1] + stops];
      };
    if (this.reset || this.exact) {
      this.r.readRenderTargetPixels(from, 1, 0, 1, 1, out);
      done();
    } else if (!this.measuring) {
      this.measuring = true;
      this.r
        .readRenderTargetPixelsAsync(from, 1, 0, 1, 1, out)
        .then(done, () => {})
        .finally(() => (this.measuring = false));
    }
  }
  /** Long exposure: 1 starts averaging the images, with time stopped; 0 goes back to moving images. */
  still = 0;
  m: Record<string, T.ShaderMaterial> = {};
  pvp = new T.Matrix4();
  private hi = 0;
  constructor(
    public r: T.WebGLRenderer,
    public G: U,
    public settings: Settings,
    /** Shared GLSL library, hooks of the level included. */
    common: string,
    /** Density of the indoor air: body of float air(vec3 p). */
    air = 'return 1.;',
    o: LookSettings = {},
  ) {
    const mk = (f: string, u: U = {}) =>
      new T.ShaderMaterial({
        vertexShader: FSV,
        fragmentShader: HEADLESS.has(f) ? f : common + HEAD + f,
        uniforms: { ...G, ...this.u, ...u },
        depthTest: false,
        depthWrite: false,
      });
    const n = () => ({ value: null as any });
    this.m = {
      linz: mk(LINZ, { tZ1: n(), uFirst: { value: 1 } }),
      ao: mk(AO, { tZ1: n(), tZ2: n() }),
      vol: mk(`float air(vec3 p) {\n  ${air}\n}\n` + VOL, {
        uFog: { value: 1 },
        uAir: { value: o.outdoorAir ?? 0.0009 },
        uHaze: { value: o.haze ?? 1 },
        uShafts: { value: new T.Vector4() },
        uShaftTint: { value: 1 },
        uBg: { value: new T.Vector2(0.05, 0.18) },
      }),
      comp: mk(COMP, { tAO: n(), tVol: n(), uHalf: { value: new T.Vector2() }, uAO: { value: 1 }, uDbg: { value: 0 } }),
      taa: mk(TAA, { tHist: n(), tVel: n(), uReset: { value: 1 }, uStill: { value: 0 }, uBeam: { value: 0 } }),
      down: mk(DOWN, { uK: { value: 0 } }),
      up: mk(UP, { tLow: n(), uMix: { value: 0.5 } }),
      expo: mk(EXPO, { tLow: n(), tPrev: n(), tFull: n(), uDt: { value: 0 }, uReset: { value: 1 }, ...this.tones }),
      fu1: mk(FU1, { tExpo: n(), uFu: this.fu, ...this.tones }),
      fu2: mk(FU2, { uFu: this.fu }),
      fu3: mk(FU3, { tW: n(), tA: n(), uMip: { value: 0 }, uBase: { value: 0 } }),
      end: mk(FINAL, {
        ...this.tones,
        tFus: n(),
        uFp: { value: new T.Vector2() },
        uFu: this.fu,
        tVel: n(),
        tBloom: n(),
        tExpo: n(),
        tLow: n(),
        uOut: { value: new T.Vector2() },
        uOs: { value: new T.Vector2(1, 1) },
        uLens: { value: 1 },
        uBlur: { value: 0 },
        uFade: { value: 1 },
      }),
    };
    this.m.vol.defines = { LIGHT_SHADOW: 1 };
    this.m.outp = new T.ShaderMaterial({
      vertexShader: FSV,
      fragmentShader: OUTP,
      uniforms: {
        tCol: n(),
        uOut: { value: new T.Vector2() },
        uSharp: { value: 1 },
        uGrain: { value: 1 },
        uLens: { value: 1 },
        uFr: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    });
    for (const k of ['down', 'up']) {
      this.m[k].uniforms.tCol = n();
      this.m[k].uniforms.uPix = { value: new T.Vector2() };
    }
    for (const k of ['taa', 'end', 'fu1', 'fu2', 'fu3']) this.m[k].uniforms.tCol = n();
  }
  u: U = {
    tCol: { value: null },
    tDep: { value: null },
    uIVP: { value: new T.Matrix4() },
    uPVP: { value: new T.Matrix4() },
    uP: { value: new T.Matrix4() },
    uIP: { value: new T.Matrix4() },
    uCam: { value: new T.Vector3() },
    uPix: { value: new T.Vector2() },
    uSunUv: { value: new T.Vector2() },
    uHp: { value: new T.Vector2() },
    uJit: { value: new T.Vector2() },
    uBias: { value: 0 },
  };
  get mats() {
    return this.m;
  }
  /** Share of the pixels of the finished image that are drawn, along one side. */
  get scale() {
    return this.w / this.hist[0].width;
  }
  resize(W: number, H: number) {
    const o = overscan(W / H, this.settings.lens),
      w = Math.round(W * this.settings.scale * o[0]),
      h = Math.round(H * this.settings.scale * o[1]);
    if (!this.ldr || this.ldr.width !== W || this.ldr.height !== H) {
      this.ldr?.dispose();
      this.ldr = new T.WebGLRenderTarget(W, H, {
        type: T.HalfFloatType,
        format: T.RGBAFormat,
        minFilter: T.NearestFilter,
        magFilter: T.NearestFilter,
        depthBuffer: false,
      });
    }
    if (w === this.w && h === this.h) return;
    for (const t of [
      this.vel,
      this.main,
      this.ao,
      this.z1,
      this.z2,
      this.vol,
      this.comp,
      ...(this.hist ?? []),
      ...(this.bloom ?? []),
      ...(this.up ?? []),
      this.refl,
      this.fuE,
      this.fuW,
      ...(this.fuA ?? []),
    ])
      t?.dispose();
    this.w = w;
    this.h = h;
    // a single colour output: Chrome on Windows compiles a shader with two outputs twice, and the second time blocks a frame
    this.main = rt(w, h, { depthBuffer: true, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    this.vel = rt(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    this.depth = new T.DepthTexture(w, h, T.FloatType);
    this.main.depthTexture = this.depth;
    const a = w >> 1,
      b = h >> 1;
    this.ao = rt(a, b, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    const zf = { format: T.RedFormat, type: T.FloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter };
    this.z1 = rt(a, b, zf);
    this.z2 = rt(w >> 3, h >> 3, zf);
    this.vol = rt(a, b);
    this.comp = rt(w, h);
    // the past is kept at the size of the screen: each image, shifted by a fraction of a pixel, fills it a little more
    const hw = Math.max(w, Math.round(W * o[0])),
      hh = Math.max(h, Math.round(H * o[1]));
    this.hist = [rt(hw, hh), rt(hw, hh)];
    this.bloom = [];
    this.up = [];
    for (let i = 0, x = a, y = b; i < 7; i++, x >>= 1, y >>= 1) {
      this.bloom.push(rt(x, y));
      this.up.push(rt(x, y));
    }
    this.refl = new T.WebGLArrayRenderTarget(a, b, 2, { type: T.HalfFloatType });
    const fa = a >> 1,
      fb = b >> 1,
      mp = { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter };
    this.fuE = rt(fa, fb, mp);
    this.fuW = rt(fa, fb, mp);
    this.fuA = [];
    for (let i = 0; i < 7 && fb >> i > 2; i++) this.fuA.push(rt(fa >> i, fb >> i));
    this.reset = 2;
  }
  private pass(k: string, t: T.WebGLRenderTarget | null) {
    blit(this.r, this.m[k], t);
  }
  /** Called once the scene is drawn into this.main. cam: matrices without jitter. */
  post(
    cam: T.PerspectiveCamera,
    jit: T.Matrix4,
    dt: number,
    W: number,
    H: number,
    out: T.WebGLRenderTarget | null = null,
  ) {
    const u = this.u,
      m = this.m,
      S = this.settings,
      vp = new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
      jvp = new T.Matrix4().multiplyMatrices(jit, cam.matrixWorldInverse);
    u.tCol.value = this.main.texture;
    u.tDep.value = this.depth;
    u.uIVP.value.copy(jvp).invert();
    u.uP.value.copy(jit);
    u.uIP.value.copy(jit).invert();
    u.uCam.value.copy(cam.position);
    u.uPix.value.set(1 / this.w, 1 / this.h);
    u.uHp.value.set(1 / this.hist[0].width, 1 / this.hist[0].height);
    u.uJit.value.set(
      ((jit.elements[8] - cam.projectionMatrix.elements[8]) * this.w) / 2,
      ((jit.elements[9] - cam.projectionMatrix.elements[9]) * this.h) / 2,
    );
    u.uBias.value = S.exposure;
    if (this.reset) this.pvp.copy(vp);
    u.uPVP.value.copy(this.pvp);
    const sd = this.G.uSunDir.value as T.Vector3,
      sp = new T.Vector4(sd.x, sd.y, sd.z, 0).applyMatrix4(vp);
    if (sp.w > 0) u.uSunUv.value.set((sp.x / sp.w) * 0.5 + 0.5, (sp.y / sp.w) * 0.5 + 0.5);
    else u.uSunUv.value.set(-9, -9);
    m.comp.uniforms.uAO.value = S.occlusion ? 1 : 0;
    if (S.occlusion || this.frame === 0) {
      m.linz.uniforms.uFirst.value = 1;
      m.linz.uniforms.tZ1.value = null;
      this.pass('linz', this.z1);
      m.linz.uniforms.uFirst.value = 0;
      m.linz.uniforms.tZ1.value = this.z1.texture;
      this.pass('linz', this.z2);
      m.ao.uniforms.tZ1.value = this.z1.texture;
      m.ao.uniforms.tZ2.value = this.z2.texture;
      this.pass('ao', this.ao);
    }
    m.vol.uniforms.uFog.value = S.air ? S.mist * this.dust : 0;
    this.pass('vol', this.vol);
    m.comp.uniforms.tAO.value = this.ao.texture;
    m.comp.uniforms.tVol.value = this.vol.texture;
    m.comp.uniforms.uHalf.value.set(1 / this.ao.width, 1 / this.ao.height);
    this.pass('comp', this.comp);
    const src = this.hist[this.hi],
      dst = this.hist[1 - this.hi];
    m.taa.uniforms.tCol.value = this.comp.texture;
    m.taa.uniforms.tHist.value = src.texture;
    m.taa.uniforms.tVel.value = m.end.uniforms.tVel.value = this.vel.texture;
    m.taa.uniforms.uReset.value = this.reset ? 1 : 0;
    m.taa.uniforms.uBeam.value = this.beam ? 1 : 0;
    m.taa.uniforms.uStill.value = this.still ? 1 / this.still++ : 0;
    this.pass('taa', dst);
    this.hi = 1 - this.hi;
    let p: T.WebGLRenderTarget = dst;
    for (let i = 0; i < 7; i++) {
      m.down.uniforms.tCol.value = p.texture;
      m.down.uniforms.uPix.value.set(1 / p.width, 1 / p.height);
      m.down.uniforms.uK.value = i === 0 ? 1 : 0;
      this.pass('down', this.bloom[i]);
      p = this.bloom[i];
    }
    for (let i = 5; i >= 0; i--) {
      m.up.uniforms.tCol.value = this.bloom[i].texture;
      m.up.uniforms.tLow.value = p.texture;
      m.up.uniforms.uPix.value.set(1 / p.width, 1 / p.height);
      m.up.uniforms.uMix.value = 0.62;
      this.pass('up', this.up[i]);
      p = this.up[i];
    }
    const e = this.frame % 2;
    m.expo.uniforms.tLow.value = this.bloom[4].texture;
    m.expo.uniforms.tFull.value = dst.texture;
    m.expo.uniforms.tPrev.value = this.expo[1 - e].texture;
    m.expo.uniforms.uDt.value = dt;
    m.expo.uniforms.uReset.value = this.reset ? 1 : 0;
    this.pass('expo', this.expo[e]);
    this.meter(this.expo[e]);
    if (this.fu.value.z > 0) {
      m.fu1.uniforms.tCol.value = this.bloom[1].texture;
      m.fu1.uniforms.tExpo.value = this.expo[e].texture;
      this.pass('fu1', this.fuE);
      m.fu2.uniforms.tCol.value = this.fuE.texture;
      this.pass('fu2', this.fuW);
      const q = m.fu3.uniforms;
      q.tCol.value = this.fuE.texture;
      q.tW.value = this.fuW.texture;
      for (let i = this.fuA.length - 1; i >= 0; i--) {
        q.uMip.value = i;
        q.uBase.value = i === this.fuA.length - 1 ? 1 : 0;
        q.tA.value = this.fuA[i + 1]?.texture ?? null;
        this.pass('fu3', this.fuA[i]);
      }
    }
    const f = m.end.uniforms;
    f.tFus.value = this.fuA[0].texture;
    f.uFp.value.set(1 / this.fuA[0].width, 1 / this.fuA[0].height);
    f.tCol.value = dst.texture;
    f.tBloom.value = this.up[0].texture;
    f.tExpo.value = this.expo[e].texture;
    f.uOut.value.set(W, H);
    f.uOs.value.set(...overscan(W / H, S.lens));
    f.uLens.value = S.lens * LENS;
    f.uBlur.value = S.blur * 0.3 * Math.min(1.5, 1 / 60 / Math.max(dt, 0.002));
    this.pass('end', this.ldr);
    const g = m.outp.uniforms;
    g.tCol.value = this.ldr.texture;
    g.uOut.value.set(W, H);
    g.uSharp.value = S.sharpness;
    g.uGrain.value = S.grain;
    g.uLens.value = S.lens;
    g.uFr.value = this.frame;
    this.pass('outp', out);
    this.pvp.copy(vp);
    if (this.reset) this.reset--;
    this.frame++;
  }
}
