import * as T from 'three';
import { download } from '../files';
import type { CustomMesh, Uniforms } from '../level';

/**
 * The distant outdoors: cloudy sky, valley, forest made of cards facing the player. Lit at any hour by the same sun
 * as the level.
 */
const image = async (b: Blob, srgb: boolean, wrap: T.Wrapping, aniso = 8) => {
  const i = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }),
    t = new T.Texture(i as any);
  t.flipY = false;
  t.premultiplyAlpha = false;
  t.wrapS = wrap;
  t.wrapT = T.ClampToEdgeWrapping;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = aniso;
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
  t.needsUpdate = true;
  return t;
};
const picture = async (url: string) => {
  const d = await download(url),
    h = new DataView(d).getUint32(0, true),
    t = JSON.parse(new TextDecoder().decode(new Uint8Array(d, 4, h))) as Record<string, [number, number]>;
  return (n: string, srgb: boolean, wrap: T.Wrapping) =>
    image(new Blob([new Uint8Array(d, 4 + h + t[n][0], t[n][1])], { type: 'image/webp' }), srgb, wrap);
};
/** Photographed sky (clouds) and tree atlas: colour, relief, and how much light crosses the leaves to each point. */
export type Landscape = { sky: T.Texture; treesC: T.Texture; treesN: T.Texture; treesO: T.Texture };
/** The sky and the trees. They take 300 MB on the graphics card: a level without a forest only needs `loadSky`. */
export const loadLandscape = async (url: string): Promise<Landscape> => {
  const read = await picture(url),
    [sky, treesC, treesN, treesO] = await Promise.all([
      read('sky', false, T.RepeatWrapping),
      read('trees_c', true, T.ClampToEdgeWrapping),
      read('trees_n', false, T.ClampToEdgeWrapping),
      read('trees_o', false, T.ClampToEdgeWrapping),
    ]);
  return { sky, treesC, treesN, treesO };
};
/** The clouds alone. */
export const loadSky = async (url: string) => (await picture(url))('sky', false, T.RepeatWrapping);

const OUTDOORS = /* glsl */ `
uniform vec4 uWoods; // where the player stands (x, z); distances where the cards of the forest give way to the terrain
uniform float uCloudShade;
// diffuse light received outdoors, far from the probes
vec3 outdoorE(vec3 n) {
  vec3 h = mix(uSkyZen, uSkyHor, .45);
  return (mix(h * .16 + uSunCol * max(uSunDir.y, 0.) * .018, h * .92, .5 + .5 * n.y)) * 1.15
    +uGlow * .3 * max(dot(n, vec3(uGlowDir.x, .25, uGlowDir.y)), 0.);
}
// the clouds walk their shadow over the forest and the hills, never over the level; it fades when the sun is low, or
// the far shore would stay dull while the foreground is in full sun
float cloudShade(vec3 p) {
  float k = uCloudShade * smoothstep(.20, .55, uSunDir.y) * (1. - uNight) * smoothstep(140., 330., length(p.xz - uWoods.xy));
  if (k <= 0.) return 1.;
  vec2 q = (p.xz + uSunDir.xz / max(uSunDir.y, .2) * (900. - p.y)) * .00031 + uTime * vec2(.00052, .00021);
  float n = textureLod(uNoise, q, 0.).r * .62 + textureLod(uNoise, q * 3.1 + .37, 0.).g * .27
    + textureLod(uNoise, q * 9.7 + .11, 0.).b * .11;
  return 1. - k * smoothstep(.50, .60, n);
}
`;
export const SKY_FRAG = /* glsl */ `
layout(location = 0) out highp vec4 oCol;
in vec3 vW;
uniform sampler2D uClouds;
uniform vec3 uNua;
uniform vec4 uNu;
uniform vec3 uAir; // by day: sun on the clouds, light of the sky on them, blue of the sky
// many faint stars, few bright ones, one pixel wide whatever the size of the image
vec3 stars(vec3 d) {
  const float K = 210.;
  float e = asin(clamp(d.y, 0., 1.)) * K, l = floor(e), ce = cos((l + .5) / K);
  vec2 g = vec2(atan(d.z, d.x) * K * ce, e), i = floor(g), f = fract(g);
  float h = h12(i + 3.7);
  if (h > .034) return vec3(0.);
  vec2 q = f - vec2(h12(i + 11.3), h12(i + 27.1)) * .7 - .15;
  float r = max(length(fwidth(d)) * K * .5, .08), m = h12(i + 41.9), b = .03 + .42 * pow(m, 18.) + .09 * pow(m, 4.);
  return mix(vec3(1., .86, .72), vec3(.78, .88, 1.), h12(i + 5.3)) * b * exp(-dot(q, q) / (r * r) * 1.6)
    * (1. + .22 * sin(uTime * 5. + m * 90.)) * smoothstep(.02, .22, d.y);
}
void main() {
  vec3 d = normalize(vW);
  vec3 c = airSky(d);
  float el = asin(clamp(d.y, 0., 1.)) * 57.29578, day = (1. - uNight) * smoothstep(.02, .4, uSunDir.y), veil = 0.;
  c *= mix(vec3(1.), vec3(.66, .9, 1.16), uAir.z * day * smoothstep(-.02, .5, d.y));
  if (el > .8) {
    vec2 u = vec2(atan(d.z, d.x) * .15915494 - uNu.x + .5 + uTime * uNu.y, sqrt(el / 90.));
    vec2 gx = dFdx(u), gy = dFdy(u);
    gx.x -= round(gx.x);
    gy.x -= round(gy.x);
    // a photograph of the whole sky has ten pixels per degree, the screen thirty: small billows take over from there
    vec2 q = d.xz / (d.y + .35) + uTime * uNu.y * 6.28;
    vec4 b1 = texture(uNoise, q * .7), b2 = texture(uNoise, q * 2.1 + .37);
    vec2 roll = (b1.rg - .5) * .6 + (b2.gb - .5) * .4;
    vec4 n = textureGrad(uClouds, u + roll * vec2(.0022, .010), gx, gy);
    float fray = dot(vec4(b1.b, b2.r, b2.g, texture(uNoise, q * 5.3 + .11).r), vec4(.3, .3, .2, .2)) - .5;
    n.r = clamp(n.r + fray * 2.2 * n.r * (1. - n.r), 0., 1.);
    n.g *= 1. + fray * .9 * (1. - .5 * n.r);
    float a = n.r * smoothstep(1.2, 6., el) * uNu.z, k = pow(clamp(n.g / max(1. - n.g, .12), 0., 3.) * .62, mix(1., 1.35, day)),
      m = max(dot(d, uSunDir), 0.);
    // the sun lights the level all day long: the clouds open around it, frayed, and never hide it
    a *= mix(1., smoothstep(.6, 11., length(d - uSunDir) * 57.3 + 9. * (textureLod(uNoise, d.xz * 3.1, 1.).r - .5)),
      .96 * day);
    // cloud: ambient sky below, sun above, thin edges that catch fire near the sun
    vec3 am = mix(uSkyHor, uSkyZen, .45) * (.42 + .36 * k) * mix(mix(1., uAir.y, day), .75, uNight),
      so = uNua * k * mix(1., uAir.x, day) * (.055 + .05 * pow(m, 3.) + .30 * pow(m, 18.) * (1. - .72 * a) + .9 * pow(m, 160.) * (1. - a));
    c = mix(c, am + so, a);
    veil = a;
  }
  if (uNight < .5) {
    // true size of the sun, 0.53 degrees, darker towards its edge. Far too bright for any exposure
    float x = length(d - uSunDir) / .00465, e = max(fwidth(x), 1e-3);
    c += uSunCol * 150. * (.4 + .6 * sqrt(max(1. - x * x, 0.))) * smoothstep(1. + e, 1. - e, x) * pow(1. - veil, 3.);
  }
  if (uNight > .01) c += stars(d) * uNight * pow(1. - veil, 5.);
  // seen from a room, the sky escapes the warmth given to the indoors
  c *= mix(vec3(1.), vec3(.85, 1., 1.2), uAir.z * day * (1. - uOutdoorExposure));
  oCol = vec4(c * uOutdoorExposure, 0.);
}
`;

const TREE_VERT = /* glsl */ `
in vec4 aP, aI, aR;
in vec3 aD;
uniform float uTime;
#ifdef NEIGHBOURS
in vec4 aH0, aH1;
uniform vec3 uSunDir;
#endif
out vec2 vU;
out vec3 vW;
flat out vec3 vI, vX, vS;
out vec2 vH;
invariant gl_Position;
void main() {
  vec2 v = normalize(cameraPosition.xz - aP.xz);
  vec3 r = vec3(v.y, 0., -v.x);
  float f = aI.x < 0. ? -1. : 1., d = distance(cameraPosition.xz, aP.xz);
  float hy = position.y * aD.y * aP.w, ve = sin(uTime * .9 + aI.w * 40.) + .5 * sin(uTime * 2.3 + aI.w * 90.);
  vec3 p = aP.xyz + r * (position.x * aD.x * aP.w * f + ve * .0022 * hy * smoothstep(140., 20., d))
    +vec3(0., hy + position.x * f * aD.z * aD.x * aP.w, 0.);
  vU = aR.xy + vec2(position.x + .5, 1. - position.y) * aR.zw;
  vW = p;
  vI = aI.yzw;
  vX = vec3(v, f);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  vS = vec3(1e3, 1., 0.);
  vH = vec2(position.y, 1.);
#ifdef NEIGHBOURS
  // what the neighbours and the hills hide: slope of the horizon in eight directions, taken halfway up the tree
  float H[8] = float[8](aH0.x, aH0.y, aH0.z, aH0.w, aH1.x, aH1.y, aH1.z, aH1.w);
  for (int k = 0; k < 8; k++) H[k] = tan(H[k] * 1.5707963 - .1745329);
  float band = step(40., aD.x), Hc = aD.y * aP.w, q = mod(atan(uSunDir.z, uSunDir.x) * 1.2732395 + 8., 8.),
    e = mix(9., 45., band), y = (position.y - .5) * Hc / e, o = 0., w = 0.;
  int i = int(q);
  vS = vec3((uSunDir.y / max(length(uSunDir.xz), .05) - mix(H[i & 7], H[(i + 1) & 7], fract(q))) * e, Hc, band);
  for (int k = 0; k < 8; k++) {
    float a = float(k) * .78539816, p = .25 + .75 * max(cos(a) * v.x + sin(a) * v.y, 0.), t = max(H[k] - y, 0.);
    o += p * (1. - t / sqrt(1. + t * t));
    w += p;
  }
  vH.y = o / w;
#endif
}
`;
const THRESHOLD = /* glsl */ `
uniform sampler2D uTreeC;
// Seen from close, a pixel of the picture covers several on the screen and the foliage would melt: leaves drawn at its
// scale take over. x: height in the nearest leaf, y: its chance, z: how much they count
vec3 leaf(vec2 u) {
  vec2 s = vec2(textureSize(uTreeC, 0)), d = fwidth(u) * s, p = u * s * .55, i = floor(p);
  float near = smoothstep(.75, .3, max(d.x, d.y));
  vec3 best = vec3(0., .5, near);
  if (near > 0.) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = i + vec2(x, y);
    vec3 h = fract(sin(vec3(dot(g, vec2(127.1, 311.7)), dot(g, vec2(269.5, 183.3)), dot(g, vec2(419.2, 371.9)))) * 43758.5453);
    float a = h.z * 6.2831853, c = cos(a), n = sin(a);
    vec2 q = p - g - .15 - .7 * h.xy;
    q = vec2(c * q.x + n * q.y, c * q.y - n * q.x);
    float k = 1. - length(vec2(q.x, q.y * (2.1 + 1.2 * abs(q.x)))) * 1.25;
    if (k > best.x) best.xy = vec2(k, fract(h.z * 7.13 + h.x));
  }
  return best;
}
float al(vec2 u, vec3 f) {
  vec2 d = fwidth(u) * vec2(textureSize(uTreeC, 0));
  float l = max(0., log2(max(d.x, d.y)));
  float t = texture(uTreeC, u, -.5).a;
  return t + (f.x - .3) * 1.1 * f.z * smoothstep(.04, .3, t) - .44 / (1. + .30 * l);
}
`;
const TREE_DEPTH = /* glsl */ `
precision highp float;
in vec2 vU;
out highp vec4 o;
${THRESHOLD}void main() {
  if (al(vU, leaf(vU)) < 0.) discard;
  o = vec4(1.);
}
`;
const TREE_FRAG =
  THRESHOLD +
  OUTDOORS +
  /* glsl */ `
layout(location = 0) out highp vec4 oCol;
in vec2 vU;
in vec3 vW;
flat in vec3 vI, vX, vS; // vS: height of the sunlight above the middle of the tree, height of the tree, band of trees
in vec2 vH; // height in the image, share of the sky left by the neighbours
uniform sampler2D uTreeN, uTreeO;
void main() {
  vec3 near = leaf(vU);
  if (al(vU, near) < 0.) discard;
  vec4 c = texture(uTreeC, vU, -.5), q = texture(uTreeN, vU, -.5), o = max(texture(uTreeO, vU, -.5), .004);
  vec2 xy = q.xy * 2. - 1.;
  vec3 T = vec3(vX.x, 0., vX.y), Rr = vec3(vX.y, 0., -vX.x) * vX.z;
  vec3 n = normalize(Rr * xy.x + vec3(0., 1., 0.) * xy.y + T * sqrt(max(1. - dot(xy, xy), .02)));
  float fe = q.w;
  vec3 a = c.rgb * .25 * mix(vec3(1.), mix(vec3(.94, .99, 1.02), vec3(1.14, 1.03, .78), vI.x), fe) * vI.y;
  a = mix(vec3(lum(a)), a, .95);
  a *= mix(1., (.45 + 1.1 * near.x) * (.7 + .6 * near.y), near.z * fe);
  vec3 V = normalize(cameraPosition - vW);
  float nl = dot(n, uSunDir), ds = max(dot(-V, uSunDir), 0.);
  // the tree shades itself: share of the light that crosses its leaves to this point, measured once in five directions
  vec3 S = vec3(dot(uSunDir, Rr), uSunDir.y, dot(uSunDir, T)), S2 = S * S;
  float tr = pow(S.x > 0. ? o.r : o.g, S2.x) * pow(o.b, S2.y) * pow(S.z > 0. ? o.a : max(q.z, .004), S2.z),
    ci = .05 + .48 * o.b + .24 * o.a + .18 * (o.r + o.g) + .12 * q.z;
  // so do its neighbours: the sun only reaches what stands above them, and the sky closes towards the foot
  float hs = (vH.x - mix(.5, .40, vS.z)) * vS.y + vS.x + (o.b - .40) * .30 * vS.y * (1. - vS.z);
  tr *= smoothstep(-.10 * vS.y, .16 * vS.y, hs);
  ci *= mix(.10, 1., vH.y * mix(1., smoothstep(.02, .45, vH.x), .45 * (1. - vS.z)));
  vec3 col = a * outdoorE(normalize(n + vec3(0., .35, 0.))) * ci
    + uSunCol * cloudShade(vW) * a / PI * 1.25 * tr * (mix(max(nl, 0.), .3 + .75 * max(nl, 0.), fe)
    + fe * vec3(1.25, 1.12, .48) * (.22 * max(-nl, 0.) + .5 * pow(ds, 6.)));
  oCol = vec4(mist(col, vW) * uOutdoorExposure, 0.);
}
`;
const VAL_VERT = /* glsl */ `
out vec3 vW, vN;
out vec2 vD;
invariant gl_Position;
void main() {
  vW = position;
  vN = normal;
  vD = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`;
const VAL_FRAG =
  OUTDOORS +
  /* glsl */ `
layout(location = 0) out highp vec4 oCol;
in vec3 vW, vN;
in vec2 vD; // distance to the shore, share of forest
float treetops(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float m = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), h = vec2(h12(i + g), h12(i + g + 17.3));
    float d = length(g + .15 + .7 * h - f);
    m = max(m, (1. - d * 1.05) * (.55 + .8 * h.x));
  }
  return m;
}
float ridges(vec2 q) {
  return texture(uNoise, q).r + .42 * texture(uNoise, q * 2.7 + .3).g + .20 * texture(uNoise, q * 6.9 + .6).b;
}
void main() {
  float dist = distance(cameraPosition, vW), px = dist * .0006;
  vec3 N = normalize(vN);
  float g2 = texture(uNoise, vW.xz * .017).r, g3 = texture(uNoise, vW.xz * .11).a,
    g4 = texture(uNoise, vW.xz * .0009 + .4).r;
  // the trees are cards as far as the forest goes; beyond, one bump per treetop, fading out when it becomes finer than
  // a pixel
  float far = smoothstep(uWoods.z, uWoods.w, length(vW.xz - uWoods.xy)),
    rock = smoothstep(.70, .50, N.y + .22 * (g2 - .5)) * smoothstep(180., 420., vW.y),
    glade = smoothstep(.62, .38, texture(uNoise, vW.xz * .00083 + .7).g + .25 * (g2 - .5)),
    wood = smoothstep(.25, .62, vD.y + .35 * (g3 - .5) - far * .9 * glade) * (1. - rock) * smoothstep(1., 5., vD.x);
  float e = 9., k = smoothstep(e * .9, e * .18, px) * far;
  vec2 p = (vW.xz + 14. * vec2(g3, g2)) / e;
  float c0 = 0., cx = 0., cz = 0.;
  if (k > 0.) {
    c0 = treetops(p);
    cx = treetops(p + vec2(.12, 0.));
    cz = treetops(p + vec2(0., .12));
  }
  // relief the mesh is too coarse for: spurs and gullies of the mountains, from one to eight hundred metres
  float mo = smoothstep(1500., 2600., dist);
  vec2 rv = vec2(0.);
  if (mo > 0.) {
    vec2 q = vW.xz * .00062 + .21;
    float r0 = ridges(q);
    rv = vec2(ridges(q + vec2(.012, 0.)) - r0, ridges(q + vec2(0., .012)) - r0) * 5.2 * mo;
  }
  vec3 n = normalize(N - vec3(cx - c0, 0., cz - c0) * (4.2 * k * wood) - vec3(g3 - .5, 0., g2 - .5) * .35
    - vec3(rv.x, 0., rv.y));
  // grass, green in the hollows and dry on the bumps; far away the forest, under the real trees needles and shade
  vec3 grass = mix(vec3(.062, .082, .026), vec3(.112, .112, .050), smoothstep(.30, .75, g2 * .6 + g4 * .6 - .1))
      * (.62 + .75 * g3),
    leaves = mix(vec3(.022, .034, .017), vec3(.040, .054, .023), g3) * (.55 + .9 * mix(.5, max(c0, 0.), k)),
    needles = vec3(.030, .026, .016) * (.5 + g3);
  vec3 a = mix(grass, mix(needles, leaves, far), wood);
  a = mix(a, vec3(.17, .16, .145) * (.55 + .8 * g2), rock);
  // at the edge of the water, the strip that the lake uncovers
  a = mix(vec3(.112, .100, .076) * (.45 + 1.0 * g3), a, smoothstep(.8, 3.4, vD.x + 1.6 * (g3 - .5)));
  a *= 1. - .5 * smoothstep(.6, -.2, vD.x);
  float ao = mix(1., mix(.22, .45 + .55 * sat(c0 * 1.6), far), wood);
  vec3 V = normalize(cameraPosition - vW);
  float nl = max(dot(n, uSunDir), 0.) * smoothstep(-.06, .10, dot(N, uSunDir) + .03)
    * mix(1., woodShade(vW), smoothstep(140., 70., dist) * smoothstep(1., 6., vD.x))
    * mix(1., .10, smoothstep(.10, .55, vD.y) * (1. - far) * smoothstep(2., 9., vD.x)) * cloudShade(vW);
  vec3 col = a * (outdoorE(n) * ao
    + uSunCol / PI * (nl * ao + .10 * wood * far * pow(max(dot(-V, uSunDir), 0.), 4.)));
  oCol = vec4(mist(col, vW) * uOutdoorExposure, 0.);
}
`;
/** Size of the engine's atlas, in pixels. */
export const TREES_SIZE: readonly [number, number] = [4096, 4672];
/**
 * Trees of the engine's atlas, cut out of photographs: x, y, width, height in pixels, width and height in metres, margin
 * under the foot in metres, and shape of the crown: 0 rounded, 1 conical, 2 a band of some thirty trees for the distant
 * slopes.
 */
export const TREES: Record<string, readonly number[]> = {
  spruce1: [2904, 0, 758, 1281, 15.863, 26.808, 0.402, 1],
  spruce2: [1360, 1248, 678, 1176, 14.937, 25.909, 0.449, 1],
  spruce3: [3672, 1024, 408, 1003, 8.972, 22.055, 0.528, 1],
  spruce4: [504, 1544, 488, 980, 13.09, 26.288, 0.644, 1],
  spruce5: [3440, 2040, 496, 861, 12.02, 20.866, 0.931, 1],
  spruce6: [2824, 1296, 539, 998, 13.223, 24.484, 0.736, 1],
  spruce7: [3672, 0, 336, 1012, 8.101, 24.398, 0.694, 1],
  spruce8: [696, 2536, 280, 874, 7.549, 23.564, 0.776, 1],
  spruce9: [0, 1544, 492, 985, 12.765, 25.557, 0.778, 1],
  maple1: [2048, 2312, 1379, 859, 28.542, 17.779, 0.387, 0],
  birch: [2048, 1248, 768, 1056, 12.19, 16.762, 0.381, 0],
  linden: [2696, 3184, 920, 741, 18.337, 14.769, 0.383, 0],
  plum: [1000, 2432, 909, 838, 14.87, 13.708, 0.353, 0],
  ash1: [0, 2544, 684, 849, 13.587, 16.864, 0.429, 0],
  maple2: [0, 3424, 933, 736, 12.47, 9.837, 0.417, 0],
  willow: [2696, 3936, 891, 595, 9.736, 6.502, 0.249, 0],
  bush: [944, 3992, 595, 335, 8.718, 4.908, 0.457, 0],
  ash2: [984, 3280, 468, 700, 8.019, 11.994, 0.493, 0],
  band1: [1552, 4008, 512, 272, 64, 34, 1, 2],
  band2: [2072, 4008, 512, 272, 64, 34, 1, 2],
  band3: [0, 4168, 512, 272, 64, 34, 1, 2],
  band4: [1552, 4288, 512, 272, 64, 34, 1, 2],
  band5: [2072, 4288, 512, 272, 64, 34, 1, 2],
  band6: [520, 4336, 512, 272, 64, 34, 1, 2],
  broadleaf1: [1360, 0, 1536, 1236, 24.561, 19.764, 0, 0],
  broadleaf2: [1920, 3184, 768, 810, 4.405, 4.646, 0, 0],
  pine1: [0, 0, 672, 1536, 8.953, 20.464, 0, 1],
  fir1: [680, 0, 672, 1536, 6.392, 14.609, 0, 1],
};
/** A forest, from the nearest tree to the farthest: the hidden ones then cost almost nothing. */
export interface Woods {
  /** Foot of the card x, y, z, and scale. The foot of the tree is above it by its margin: subtract it, times the scale. */
  p: ArrayLike<number>;
  /** Rank in the atlas plus one (negative: flipped), tint 0 to 1, brightness around 1, random 0 to 1. */
  i: ArrayLike<number>;
  /**
   * What hides the sky from each tree, neighbours and hills, in eight directions: see `horizons`. It makes a forest out
   * of cards: a low sun only lights the treetops, and the gaps stay dark. Without it, each tree is lit as if it stood
   * alone.
   */
  horizon?: Uint8Array;
  /** Slope of the ground along each card, for the bands. */
  slope?: ArrayLike<number>;
}
export interface LandscapeOptions {
  /** Where the player stands, x and z: the forest is split into sectors around this point. */
  center?: readonly [number, number];
  /** Trees of another atlas, and its size in pixels. */
  trees?: Record<string, readonly number[]>;
  size?: readonly [number, number];
  /** Darkness of the shadow of the clouds on the hills, 0 to 1. */
  clouds?: number;
}
/**
 * Distant landscape: a wooded terrain and trees as cards facing the player, by the thousands. terrain: positions,
 * normals, and in uv the distance to the shore in metres (negative under water; 400 far from any water) and the share of
 * forest, 0 in the meadows to 1 under the trees.
 */
export function landscape(
  terrain: T.BufferGeometry,
  wood: Woods,
  tx: Pick<Landscape, 'treesC' | 'treesN' | 'treesO'>,
  { uniforms: G, common: COMMON }: { uniforms: Uniforms; common: string },
  { center: [cx, cz] = [0, 0], trees = TREES, size: [W, H] = TREES_SIZE, clouds = 0.84 }: LandscapeOptions = {},
): CustomMesh[] {
  const n = wood.p.length / 4,
    names = Object.keys(trees),
    away = (i: number) => Math.hypot(wood.p[i * 4] - cx, wood.p[i * 4 + 2] - cz);
  let reach = 0;
  for (let i = 0; i < n; i++) reach = Math.max(reach, away(i));
  const shared = {
      ...G,
      uTreeC: { value: tx.treesC },
      uTreeN: { value: tx.treesN },
      uTreeO: { value: tx.treesO },
      uWoods: { value: new T.Vector4(cx, cz, reach * 0.73, reach * 0.945 + 1) },
      uCloudShade: { value: clouds },
    },
    base = { glslVersion: T.GLSL3, depthFunc: T.LessEqualDepth } as const,
    L: CustomMesh[] = [];
  {
    const m = new T.ShaderMaterial({
      ...base,
      name: 'valley',
      vertexShader: '',
      fragmentShader: COMMON + VAL_FRAG,
      uniforms: shared,
    });
    m.vertexShader = VAL_VERT;
    const d = new T.ShaderMaterial({
      name: 'd-valley',
      vertexShader:
        'varying float q;invariant gl_Position;void main(){q=0.;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying float q;void main(){gl_FragColor=vec4(1.);}',
      colorWrite: false,
    });
    const o = new T.Mesh(terrain, m);
    o.frustumCulled = false;
    L.push({ o, m, d });
  }
  if (!n) return L;
  // forest: one sheet of cards per sector, to draw only what is ahead
  const vs = TREE_VERT,
    defines = wood.horizon ? { NEIGHBOURS: 1 } : {},
    m = new T.ShaderMaterial({
      ...base,
      name: 'trees',
      defines,
      vertexShader: vs,
      fragmentShader: COMMON + TREE_FRAG,
      uniforms: shared,
      side: T.DoubleSide,
    }),
    d = new T.ShaderMaterial({
      ...base,
      name: 'd-trees',
      defines,
      vertexShader: vs,
      fragmentShader: TREE_DEPTH.replace('precision highp float;', ''),
      uniforms: shared,
      side: T.DoubleSide,
      colorWrite: false,
    });
  const S = new Map<string, number[]>();
  for (let i = 0; i < n; i++) {
    const r = away(i),
      a = Math.atan2(wood.p[i * 4] - cx, cz - wood.p[i * 4 + 2]),
      k = Math.floor((a / Math.PI + 1) * 9) + (r < 45 ? 'a' : r < 240 ? 'b' : r < 640 ? 'c' : 'd');
    let l = S.get(k);
    if (!l) S.set(k, (l = []));
    l.push(i);
  }
  for (const ids of S.values()) {
    const g = new T.InstancedBufferGeometry(),
      c = ids.length,
      P = new Float32Array(c * 4),
      I = new Float32Array(c * 4),
      Q = new Float32Array(c * 4),
      D = new Float32Array(c * 3),
      b = new T.Box3(),
      each = (name: string, a: Float32Array | Uint8Array, k: number) =>
        g.setAttribute(name, new T.InstancedBufferAttribute(a, k, a instanceof Uint8Array));
    g.setAttribute('position', new T.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    ids.forEach((id, j) => {
      const t = trees[names[Math.abs(wood.i[id * 4]) - 1]],
        [x, y, z, s] = [0, 1, 2, 3].map((k) => wood.p[id * 4 + k]),
        w = (t[4] * s) / 2;
      P.set([x, y, z, s], j * 4);
      for (let k = 0; k < 4; k++) I[j * 4 + k] = wood.i[id * 4 + k];
      Q.set([t[0] / W, t[1] / H, t[2] / W, t[3] / H], j * 4);
      D.set([t[4], t[5], wood.slope?.[id] ?? 0], j * 3);
      b.expandByPoint(new T.Vector3(x - w, y - w, z - w));
      b.expandByPoint(new T.Vector3(x + w, y + t[5] * s + w, z + w));
    });
    each('aP', P, 4);
    each('aI', I, 4);
    each('aR', Q, 4);
    each('aD', D, 3);
    for (const [k, name] of (wood.horizon ? ['aH0', 'aH1'] : []).entries()) {
      const h = new Uint8Array(c * 4);
      ids.forEach((id, j) => h.set(wood.horizon!.subarray(id * 8 + k * 4, id * 8 + k * 4 + 4), j * 4));
      each(name, h, 4);
    }
    g.instanceCount = c;
    g.boundingSphere = b.getBoundingSphere(new T.Sphere());
    g.boundingBox = b;
    L.push({ o: new T.Mesh(g, m), m, d });
  }
  return L;
}
