/** Toolbox for recipes: reading scans, blends, relief, fine shadows, chips, puddles, dust. */
export const TOOLBOX = /* glsl */ `
// S_<name>: layer of the scan <name>, replaced with its number when the material is built
// finer than the size on screen asks for: the images that follow each other smooth it. More so when fewer pixels are drawn
uniform float uFiner;
#define LB uFiner
void setTex0(float l, vec2 uv, out vec4 a, out vec4 b) {
  a = texture(uSetA, vec3(uv, l));
  b = texture(uSetB, vec3(uv, l));
  b.xy = b.xy * 2. - 1.;
}
void setTex(float l, vec2 uv, out vec4 a, out vec4 b) {
  a = texture(uSetA, vec3(uv, l), LB);
  b = texture(uSetB, vec3(uv, l), LB);
  b.xy = b.xy * 2. - 1.;
}
vec4 nz(vec2 p) {
  return texture(uNoise, p);
}
vec2 gOf; // offset of the dominant draw of setVar. Same scan without visible repetition: two shifted draws, joined where they look alike
void setVar(float l, vec2 uv, out vec4 a, out vec4 b) {
  float k = textureLod(uNoise, uv * .17 + l * .37, 1.).r * 9.;
  float i = floor(k), f = k - i;
  vec2 oa = sin(vec2(3.1, 7.3) * i), ob = sin(vec2(3.1, 7.3) * (i + 1.));
  vec2 dx = dFdx(uv) * .6, dy = dFdy(uv) * .6;
  vec4 a0 = textureGrad(uSetA, vec3(uv + oa, l), dx, dy), a1 = textureGrad(uSetA, vec3(uv + ob, l), dx, dy);
  float w = smoothstep(.25, .75, f + .35 * (a1.a - a0.a));
  gOf = w > .5 ? ob : oa;
  vec4 b0 = textureGrad(uSetB, vec3(uv + oa, l), dx, dy), b1 = textureGrad(uSetB, vec3(uv + ob, l), dx, dy);
  a = mix(a0, a1, w);
  b = mix(b0, b1, w);
  b.xy = b.xy * 2. - 1.;
}
// blend of two materials by height: the higher one stands out
float hb(float m, float ha, float hb_, float s) {
  return smoothstep(-s, s, (m * 2. - 1.) * (.5 + s) + (hb_ - ha) * .5);
}
// blend with a crisp edge (broken plaster, fallen crust): ragged by the smoothed relief, without speckles
float hl(float l, vec2 uv) {
  return textureLod(uSetA, vec3(uv, l), max(log2(max(length(dFdx(uv)), length(dFdy(uv))) * 2048.), 4.2)).a;
}
float netw(float m, float ha, float hb_, float k) {
  float e = (m - .5) + (hb_ - ha) * .35, w = max(clamp(fwidth(e) * .7, .012, .4), k);
  return smoothstep(-w, w, e);
}
float net(float m, float ha, float hb_) {
  return netw(m, ha, hb_, 0.);
}
vec2 plx(vec2 uv, float l, float sc, float depth) {
  vec3 v = cameraPosition - vW;
  float d = length(v);
  if (d > 7.) return uv;
  v /= d;
  vec3 t = vec3(dot(v, gT), dot(v, gB), max(dot(v, gN), .0));
  float h = texture(uSetA, vec3(uv * sc, l), .5).a;
  return uv + t.xy / (t.z + .45) * (h - .75) * depth * (1. - d / 7.);
}
float ov(float a, float b) {
  return a < .5 ? 2. * a * b : 1. - 2. * (1. - a) * (1. - b);
}
vec3 des(vec3 c, float k) {
  return mix(c, vec3(lum(c)), k);
}

// ---- fine shadows: the relief of the scan shades itself under grazing light (three steps towards the sun) ----
float micro(float l, vec2 u, float sc, float h0, float H) {
  float ds = length(cameraPosition - vW), z = dot(uSunDir, gN);
  if (ds > 9. || z < .02 || uRefl > .5) return 1.;
  vec2 t = vec2(dot(uSunDir, gT), dot(uSunDir, gB)) / z;
  float L = max(length(t), 1e-3), m = min(H * L, .07), o = 0.,
    lod = max(log2(max(length(dFdx(vW)), length(dFdy(vW))) * sc * 2048.) - .7, 0.);
  t *= m / L;
  for (int i = 1; i < 4; i++) {
    float k = float(i) * (.12 + .07 * float(i));
    o = max(o, textureLod(uSetA, vec3(u + t * k * sc, l), lod).a - h0 - k * m / (H * L));
  }
  return 1. - smoothstep(.015, .15, o) * (1. - smoothstep(5., 9., ds));
}
// ---- small flat chips (plaster, paint, tile, brick): at most one per cell, three sizes, each with its shadow ----
struct Ecl {
  vec4 c, s, r;
  float e;
};
Ecl size(vec4 k, vec4 h) {
  vec4 f = fract(vec4(h.x, h.y, h.z, k.w) * vec4(7.13, 11.7, 5.31, 17.9));
  vec4 a = 1.5708 * (vec4(0., 1., 2., 3.) + .78 * (f - .5)) + k.x * 6.2832;
  Ecl o;
  o.c = cos(a);
  o.s = sin(a);
  o.r = .24 + .62 * f.wxyz * f.wxyz + .1 * k.y;
  o.e = 1. + 1.1 * k.w;
  return o;
}
float edgeDist(vec2 q, Ecl o) {
  vec4 d = q.x * o.c + q.y * o.e * o.s - o.r;
  return max(max(max(d.x, d.y), max(d.z, d.w)), length(q) - 1.);
}
void chips(inout S s, vec2 p, float dens) {
  float fw = max(length(dFdx(p)), length(dFdy(p)));
  if (dens <= .01 || uRefl > .5) return;
  vec2 L = uSunDir.xz / max(uSunDir.y, .1);
  for (int i = 0; i < 4; i++) {
    float c = i == 0 ? .115 : i == 1 ? .058 : i == 2 ? .031 : .016, fd = smoothstep(.16, .06, fw / c);
    if (fd <= 0.) continue;
    float an = float(i) * 1.1 + .4;
    mat2 R = mat2(cos(an), sin(an), -sin(an), cos(an));
    vec2 g = R * p / c + float(i) * 7.7, id = floor(g);
    vec4 h = h42(id + float(i) * 31. + 3.);
    if (h.w > dens * (i == 0 ? .34 : i == 1 ? .6 : .85)) continue;
    vec4 k = h42(id + 91. + float(i) * 13.);
    Ecl o = size(k, h);
    float r = .44 * (.3 + .7 * k.z * k.z);
    vec2 ce = .5 + (h.xy - .5) * (1. - 2. * r), q = (g - id - ce) / r;
    float hh = (.0010 + .0020 * k.y) * (i == 0 ? 1.7 : 1.), e = fw / c / r, di = edgeDist(q, o),
      m = (1. - smoothstep(-e, e, di)) * fd,
      sh = (1. - smoothstep(-e - .12, e + .12, edgeDist(q + R * L * hh / c / r, o))) * fd,
      t = fract(h.w * 57.3 + k.x * 3.1);
    vec3 col = t < .44 ? vec3(.35, .30, .225) : t < .56 ? vec3(.13, .19, .15) : t < .62 ? vec3(.09, .21, .19)
      : t < .71 ? vec3(.50, .475, .40) : t < .84 ? vec3(.235, .115, .07) : vec3(.075, .062, .05);
    col = mix(col * (.6 + .5 * h.z), s.alb, .12 + .3 * fract(k.y * 9.7));
    s.ao *= 1. - .45 * (1. - m) * smoothstep(.5, 0., di) * fd;
    gMic = mix(gMic * (1. - sh), 1., m);
    s.alb = mix(s.alb, col, m);
    s.ro = mix(s.ro, t > .62 && t < .71 ? .4 : .88, m);
    s.ao = mix(s.ao, 1., m);
    s.n = normalize(mix(s.n, gN + vec3(k.w - .5, 0., h.z - .5) * .45, m));
  }
}

// ---- puddles: where the level puts them, plus the current dampness ----
float puddle(vec3 p, float relief, out float damp) {
  vec2 q = p.xz;
  float n = .55 * nz(q * .047).r + .3 * nz(q * .17 + .3).g + .15 * nz(q * .71).g;
  float b = puddles(p);
  float v = n + b + uWet * .12 + relief * .05;
  damp = smoothstep(.43, .59, v);
  return smoothstep(.586, .6, v);
}

float dustUp(float amt) {
  float n = nz(vW.xz * .31).g * .6 + nz(vW.xz * 1.7).a * .4;
  return sat((gN.y - .55) * 2.5) * sat(n * 1.6 - .25) * amt;
}
void addDust(inout S s, float amt) {
  float d = dustUp(amt);
  if (d < .02) return;
  vec4 a = texture(uSetA, vec3(vW.xz * .9, S_fine_rubble), LB);
  s.alb = mix(s.alb, a.rgb * vec3(.72, .66, .55), d * .75);
  s.ro = mix(s.ro, .95, d);
  s.me *= 1. - d;
}
`;
