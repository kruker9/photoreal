import type { Hooks } from '../../level';

/**
 * Share of the light stopped by the grime of a pane. p: metres, l: place within the pane, k: age. Dust sticks along
 * the glazing bars, mostly at the bottom.
 */
export const GRIME = /* glsl */ `
float grime(vec2 p, vec2 l, float k) {
  float g = texture(uNoise, p * .35).g * .5 + texture(uNoise, p * 1.3 + k * 3.).g * .3
    +texture(uNoise, p * vec2(2.7, .25)).a * .2;
  vec2 e = min(l, 1. - l) * vec2(.73, .53);
  float b = exp(-max(min(e.x, e.y), 0.) / .03) * .5 + exp(-max(l.y, 0.) * .53 / .08) * .4;
  return clamp(smoothstep(.55 - k * .4, .86 - k * .3, g + b * .25) * .72 + k * .24 + b * .5 * (.4 + g) + .14, 0.,
    .96);
}
`;

/** Dirty panes: the grime catches the light, the rest lets you see through and reflects. */
export const GLASS =
  GRIME +
  /* glsl */ `
layout(location = 0) out highp vec4 oCol;
in vec3 vW, vN, vC;
in vec2 vUv;
in float vH;
uniform vec4 uGlass; // tint, clarity
void main() {
  if (uRefl > .5 && vW.y < uClipY) discard;
  vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
  float s = sign(dot(N, V));
  N *= s;
  vec3 I = normalize(vN); // pointing indoors
  vec2 p = abs(I.x) > .6 ? vW.zy : abs(I.z) > .6 ? vW.xy : vW.xz;
  float a = grime(p, vUv, vC.r);
  bool in_ = zone(cameraPosition) > 0;
  float sh = sunVis1(vW + uSunDir * .1) * canopy(vW, .012);
  vec3 lit = uSunCol * sh * (.16 * pow(sat(dot(-V, uSunDir)), 7.) + .014) + giRaw(vW - I * .7, -N, 1.)
    * .55 + giRaw(vW + I * .45, N, 1.) * .25;
  vec3 R = reflect(-V, N);
  float F = .04 + .96 * pow(1. - max(dot(N, V), 0.), 5.);
  vec3 rf = (in_ ? textureLod(uEnv, R, 2.4).rgb : sky(R)) * F;
  vec3 dc = mix(vec3(.30, .25, .16), vec3(.15, .165, .10), texture(uNoise, p * .21).r)
    * mix(1., .34, smoothstep(.34, .86, a));
  // tinted glass: it takes away more of what is behind it, then gives back a share of it in its own colour
  vec3 through = in_ ? sky(-V) * uOutdoorExposure : giRaw(vW - V * .8, -V, 1.) * .6 * uIndoorExposure;
  oCol = vec4(lit * dc * a * (in_ ? uOutdoorExposure : 1.) + rf * (1. - a * .6)
    + through * (1. - a) * (uGlass.rgb - uGlass.w), 1. - (1. - a) * uGlass.w);
}
`;

/** Water surface: swell, reflection of the scene, crisp glints of the lights, film of dust. */
export const waterSurface = (c: Hooks = {}) => {
  const level = /* glsl */ `
float shore(vec3 p) {
  ${c.shore ?? 'return 1.;'}
}
float deep(vec3 p) {
  ${c.deep ?? 'return 0.;'}
}
vec3 waterGlints(vec3 R, float wR) {
  ${c.waterGlints ?? 'return vec3(0.);'}
}
`;
  return /* glsl */ `
layout(location = 0) out highp vec4 oCol;
in vec3 vW, vN, vC;
in vec2 vUv;
in float vH;
uniform sampler2DArray uPlan;
uniform mat4 uPlanM1;
uniform sampler2DArray uSetA;
uniform vec4 uSkyline; // seen from the shore towards the sun: height over distance, far bank; place of the shore
uniform vec4 uGlint; // glare of the bulbs, the fires, the sun, reach of the mirror. Round source seen in the wave: d = gap between the reflected ray and the centre, r = radius of the source, w = blur of one pixel. Crisp edge, same total light when the source becomes smaller than the pixel
float glint(float d, float r, float w) {
  return smoothstep(r + w, max(r - w, 0.), d) * min(1., r * r / (.3 * (r + w) * (r + w)));
}
float ball(vec3 R, vec3 c, float r, float w) {
  float t = dot(c, R);
  return t <= 0. ? 0. : glint(length(c - R * t), r, w * t);
}
${level}
void main() {
  if (uRefl > .5) discard;
  vec3 dv = cameraPosition - vW;
  float dist = length(dv);
  vec3 V = dv / dist;
  bool below = V.y < 0.;
  float fp = dist * .0009 / max(abs(V.y), .1);
  bool lake = water(vW) == 2;
  vec3 N = waterN(vW.xz, lake ? .024 : .0135, fp);
  N = normalize(mix(N, vec3(0., 1., 0.), smoothstep(4., lake ? 160. : 40., dist) * (lake ? .85 : .6)));
  float nv = max(dot(N, abs(V.y) < .001 ? vec3(0., 1., 0.) : vec3(V.x, abs(V.y), V.z)), 1e-3);
  float F = .02 + .98 * pow(1. - nv, 5.);
  vec3 R = reflect(-V, N);
  float wR = length(fwidth(R)) * .6 + .0004;
  // mirror: the ray reflected by the wave is followed for a few metres then read back in the flipped image
  vec4 q = uPlanM1 * vec4(vW + vec3(R.x, max(R.y, .02), R.z) * uGlint.w, 1.), q0 = uPlanM1 * vec4(vW, 1.);
  vec2 u = q0.xy / q0.w;
  vec3 r = textureLod(uPlan, vec3(nudge(u, q.xy / q.w - u), 1.), 0.).rgb;
  vec3 sh = sunShadow(vW, vec3(0., 1., 0.), gl_FragCoord.xy) * bodySun(vW, vec3(0., 1., 0.), gl_FragCoord.xy)
    * sunFilterFine(vW, gl_FragCoord.xy);
  vec3 sp = uSunCol * sh * uGlint.z * glint(length(R - uSunDir), .0105, wR);
  if (lake && uNight < .5) {
    // the far woods hide the low sun, sooner close to them
    float hs = length(uSunDir.xz) + 1e-4, te = uSunDir.y / hs;
    sp *= smoothstep(.85, 1.15, te / uSkyline.x) * smoothstep(8., 17., (uSkyline.y - dot(vW.xz - uSkyline.zw, uSunDir.xz
      / hs)) * te);
  }
  if (uTorchCol.r > 0.) {
    vec3 l = uTorchPos - vW;
    float d2 = dot(l, l);
    sp += uTorchCol * torchCone(dot(-l * inversesqrt(d2), uTorchDir), l * inversesqrt(d2)) * 40. * ball(R, l, .022,
      wR);
  }
  for (int i = 0; i < 8; i++) {
    vec3 pc = uPtC[i];
    if (pc.r <= 0. || uPtP[i].w < 0. || uPtP[i].y < uWaterY || (uVeiled >> i & 1) == 1) continue;
    float k = ball(R, uPtP[i].xyz - vW, .05, wR);
    if (k > 0.) {
      vec3 l = uPtP[i].xyz - vW;
      float dl = length(l);
      sp += pc * k * uGlint.y * barrier(vW, uPtP[i].xyz) * lampVis1(i, l / dl, dl);
    }
  }
  sp += waterGlints(R, wR);
  sp *= F;
  // film of dust and leaves on the surface
  float f = texture(uNoise, vW.xz * .11 + uTime * .0006).r * .5 + texture(uNoise, vW.xz * .55 + uTime * .001).g * .35
    +texture(uNoise, vW.xz * 2.3).a * .15;
  float film = smoothstep(.53, .74, f) * .34 * (.35 + .65 * smoothstep(.42, .62, texture(uNoise, vW.xz * 7.3).a));
  float sd = lake ? 1. : shore(vW);
  film *= lake ? .25 : 1.;
  vec3 E = giE(vW, vec3(0., 1., 0.), vec3(0., 1., 0.)) + uSunCol * sh * max(uSunDir.y, 0.) / PI;
  vec3 fc = vec3(.13, .115, .07) * E;
  float a = mix(F, 1., film);
  vec3 c = r * F * (1. - film) + (fc * film + sp * (1. - film)) * (lake ? uOutdoorExposure : drownedExposure(vW));
  // the deep lake: offshore, the bottom is no longer visible, only the colour of the water lit by the sky
  if (lake) {
    // offshore or at a grazing angle. vC.x: depth
    float pr = max(deep(vW), 1. - exp(-1.6 * max(.33 * vC.x / max(V.y, .02) - 1.6, 0.)));
    vec3 base_ = WATER_COLOUR[1] * giRaw(vec3(vW.x, uWaterY + .4, vW.z), vec3(0., 1., 0.), 1.) * 1.4 * (1. - F) * uOutdoorExposure;
    c += base_ * pr * (1. - a);
    a = mix(a, 1., pr);
    vec4 bm = vec4(mist(c / uOutdoorExposure / max(a, .02), vW), 1.);
    c = mix(c, bm.rgb * uOutdoorExposure * a, step(.02, a));
  }
  if (below) {
    a = .55;
    c = giE(vW, vec3(0., 1., 0.), vec3(0., 1., 0.)) * .25;
  }
  oCol = vec4(c * sd, a * sd);
}
`;
};
