import { CUTOUT } from './vertex';
import { TOOLBOX } from '../../materials/toolbox';

/** What every recipe can read and fill: S (colour, relief, roughness…), the frame of the surface, the settings. */
export const HEAD = /* glsl */ `
layout(location = 0) out highp vec4 oCol;
in vec3 vW, vN, vC;
in vec2 vUv;
in float vH;
uniform sampler2DArray uSetA, uSetB;
uniform float uRough, uMetal, uLayer, uTone; // settings of the material
uniform sampler2D uTex;
uniform sampler2DArray uPlan; // 0: wet floors, 1: water
uniform mat4 uPlanM0, uPlanM1;
uniform vec3 uKind; // 1 or 0: seen from both sides, bulb lit by uBulb, only lets light through
#ifdef MOVER
in vec3 vL;
#define PW vL
#else
#define PW vW
#endif
struct S {
  vec3 alb;
  vec3 n;
  float ro;
  float me;
  float ao;
  float wet;
  float film; // damp floor: how much of the windows it mirrors
  vec3 tr;
  float spec;
  vec3 glow; // light given off by the material itself, whatever the exposure of its room
};
float gAl = 1.; // cover of a paint layer over its support
float gMic = 1.; // share of the sun that passes between reliefs finer than the shadow map
vec3 gN, gT, gB;
void frame(vec2 uv) {
  vec3 p1 = dFdx(vW), p2 = dFdy(vW);
  vec2 u1 = dFdx(uv), u2 = dFdy(uv);
  vec3 a = cross(p2, gN), b = cross(gN, p1);
  gT = a * u1.x + b * u2.x;
  gB = a * u1.y + b * u2.y;
  float m = inversesqrt(max(max(dot(gT, gT), dot(gB, gB)), 1e-20));
  gT *= m;
  gB *= m;
}
vec3 tn(vec2 xy) {
  return normalize(gN + gT * xy.x + gB * xy.y);
}
`;

/** What belongs to one recipe: the wear of the level, the toolbox, its functions, and its body in surface(). */
export const recipeCode = (wear: string, surface: string, functions = '') => /* glsl */ `
${CUTOUT}
${wear}
${TOOLBOX}
${functions}
S surface() {
  gMic = 1.;
  S s;
  s.n = gN;
  s.ro = .8;
  s.me = 0.;
  s.ao = 1.;
  s.wet = 0.;
  s.film = 0.;
  s.tr = vec3(0.);
  s.spec = 1.;
  s.glow = vec3(0.);
  s.alb = vC;
  vec4 a, b;
${surface}
  s.alb = clamp(s.alb, 0., .9);
  return s;
}
`;

/** Lights what surface() has filled. */
export const LIGHTING = /* glsl */ `
#ifdef HOLE
uniform vec3 uHoleA, uHoleB;
#endif
#ifdef WINDOWS
// A damp floor mirrors the windows: five rays drawn within its highlight, which stretches towards the viewer as on real
// wet concrete, are followed to the openings. a: share of the rays that go out. The disc of the sun is held back: its
// light is already counted, and a ray that falls on it would make a white dot
vec4 mirrored(vec3 p, vec3 V, vec3 N, float ro, vec2 px) {
  float a = max(ro * ro, .004), j = ign(px + 3.), q = ign2(px + 29.);
  vec3 X = normalize(vec3(N.y, -N.x, 0.)), Y = cross(N, X);
  vec4 c = vec4(0.);
  for (int i = 0; i < 5; i++) {
    float u = (float(i) + j) / 5. * .94, f = 6.2831853 * fract(q + float(i) * .618034),
      z = sqrt((1. - u) / (1. + (a * a - 1.) * u)), s = sqrt(max(1. - z * z, 0.));
    vec3 R = reflect(-V, X * (cos(f) * s) + Y * (sin(f) * s) + N * z);
    if (R.y < .01) continue;
    vec4 w = windows(p, R, a * .5);
    if (w.a <= 0.) continue;
    float g = max(dot(R, uSunDir), 0.);
    vec3 l = min(sky(R), max(uSkyHor, uSkyZen) * 5. + .02) + uSunCol * (.045 + .3 * pow(g, 10.)) * (1. - uNight * .5);
    c += vec4(w.rgb * l, w.a);
  }
  return c / 5.;
}
#endif
// ambient reflection, fitted to the box of the room. mean: its average brightness on that side
vec3 ambient(int z, vec3 R, float ro, float mean) {
  vec3 bm, bM;
  box(z, bm, bM);
  vec3 f = max((bM - vW) / R, (bm - vW) / R),
    e = textureLod(uEnv, vW + R * max(min(min(f.x, f.y), f.z), 0.) - uEnvPos, sqrt(ro) * 6.).rgb;
  // a sun patch or an opening far brighter than its surroundings: a rough surface spreads it, no sharp glint
  return e * min(1., mix(200., 2.5, smoothstep(.25, .65, ro)) * (mean + 1e-4) / (lum(e) + 1e-4));
}
void main() {
#ifdef HOLE
  if (all(greaterThan(vW, uHoleA)) && all(lessThan(vW, uHoleB))) discard;
#endif
#ifdef FLAME
  float fk = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
  vec3 hot = vec3(0.);
  if (vC.g > .5) {
    // white-hot heart, deeper edge: hue and flicker come from the light it surrounds
    for (int i = 0; i < 8; i++) if (distance(vW, uPtP[i].xyz) < .12) hot = max(hot, uPtC[i]);
    hot = hot * mix(vec3(8., 5.6, 4.), vec3(44.), fk * fk) + vec3(.012, .01, .008);
  } else {
    // one light named by its number: its colour drifts to deep red as it dies
    vec3 pc = uPtC[int(vC.r + .5)];
    if (vC.b > .001) {
      // embers that breathe
      float f = textureLod(uNoise, vUv * 2.3 + vec2(uTime * .013, -uTime * .05), 2.).g * .6
        +textureLod(uNoise, vUv * 6.1 - vec2(uTime * .021, uTime * .11), 2.).g * .4;
      f = smoothstep(.34, .70, f + (vC.b - .5) * .4);
      hot = mix(vec3(.10, .008, .001), mix(vec3(.80, .115, .008), vec3(2.0, .60, .075), f * f),
        smoothstep(.0, .55, f)) * .05;
    } else {
      // candle: blue at the foot, bright heart, golden edge
      float h = vUv.y;
      hot = mix(vec3(1., .40, .07), vec3(1., .80, .42), smoothstep(.15, .85, fk))
        * mix(.25, 1., smoothstep(.05, .34, h));
      hot = mix(vec3(.05, .12, .55) * .7, hot, smoothstep(.0, .16, h + .10 * fk)) * 6.;
    }
    hot = hot * clamp(pc.r / max(pc.g, 1e-4) * .4, 0., 1.) * smoothstep(0., .02, pc.r) + vec3(.004, .003, .002);
  }
  oCol = vec4(hot, 0.);
  return;
#endif
  gN = normalize(vN);
  if (uKind.x > .5 && !gl_FrontFacing) gN = -gN;
  S s = surface();
  vec3 V = normalize(cameraPosition - vW), N = s.n;
  if (dot(N, V) < 0.) N = normalize(N - V * dot(N, V) * 1.02);
  int zv = zone(vW + gN * .05);
  // stained glass seen from a room is lit by that room, and exposed like the day it lets through
  vec3 lit = vW;
  bool pane = false;
  if (uKind.z > .5) {
    vec3 q = vW + gN * (dot(gN, V) < 0. ? -.6 : .6);
    int z = zone(q);
    if (z > 0) {
      zv = z;
      lit = q;
      pane = true;
    }
  }
  bool out_ = zv == 0;
  float nv = max(dot(N, V), 1e-3);
  float dep = uWaterY - vW.y;
  int wk_ = dep > 0. ? water(vW) : 0;
  bool under = wk_ > 0;
  int body = wk_ == 2 ? 1 : 0;
  if (under) {
    s.wet = s.film = 0.; // the surface of the water reflects, not the film on what lies below
    float silt = WATER_LOOK[body].w;
    s.alb = mix(s.alb, vec3(lum(s.alb)), silt) * (1. + vec3(-.09, 0., .09) * silt);
  }
  {
    vec3 nx = dFdx(s.n), ny = dFdy(s.n);
    s.ro = sqrt(min(s.ro * s.ro + min((dot(nx, nx) + dot(ny, ny)) * .35, .16) * (1. - s.wet), 1.));
  } // relief too fine for the pixel: wider highlight, no shimmer. Ripples of the puddles
  if (s.wet > .01) {
    vec3 w = waterN(vW.xz, .0009, .02);
    N = normalize(mix(N, w, s.wet));
    nv = max(dot(N, V), 1e-3);
  }
  vec3 F0 = mix(vec3(.04), s.alb, s.me);
  if (under) {
    F0 *= .1;
    s.spec *= .3;
  } // under water, a wet surface hardly shines any more
  vec3 dif = s.alb * (1. - s.me);
#ifdef ALB
  oCol = vec4(dif, 1.);
  return;
#endif
  vec3 direct = vec3(0.), ind = vec3(0.);
  // what the rays found here, in place of the probes and of the approximations that go with them (rtx/rays.ts)
  vec3 way = gN, mirrored_ = vec3(0.);
  vec2 open_ = vec2(1.);
  vec4 found = uRefl < .5 && !pane ? rayLight(vW, gN, max(dot(gN, V), 0.), way, mirrored_, open_) : vec4(0.);
  float probed = 1. - found.a;
  // sun or moon
  float nl = dot(N, uSunDir), gl = dot(gN, uSunDir);
  float any_ = max(max(s.tr.r, s.tr.g), s.tr.b);
  if (uKind.z > .5) any_ = 0.;
  if ((nl > 0. && gl > -.05) || any_ > 0.) {
    float sh = sunShadow(vW, gN * sign(gl + 1e-4), gl_FragCoord.xy);
    if (sh > 0.) sh *= gMic * (uRefl < .5 ? bodySun(vW, gN, gl_FragCoord.xy) : 1.);
    vec3 sc = uSunCol * sh * sunFilterFine(vW + gN * .01, gl_FragCoord.xy);
    if (under) {
      vec3 T = exp(-WATER_SUN[body] * dep / max(uSunDir.y, .35));
      sc *= T * WATER_LOOK[body].y * (1. + WATER_LOOK[body].z * caustic(vW.xz - uSunDir.xz * dep, uTime));
    }
    float ne = max(nl, 0.);
    direct += sc * (dif / PI * ne * (1.9 - .9 * ne) * sat(gl * 8. + .5) + brdfSpec(N, V, uSunDir, F0, max(s.ro, .045))
      * max(nl, 0.) * s.spec * sat(gl * 8. + .5));
    if (any_ > 0.) direct += sc * s.tr / PI * (max(-nl, 0.) * .75 + .25 * pow(sat(dot(V, -uSunDir)), 3.));
  }
#ifdef SHIMMER
  // light that dances, sent back by the water
  if (zv > 0 && uKind.z < .5 && vW.y > uWaterY && uSunDir.y > .03) {
    vec3 l = vec3(uSunDir.x, -uSunDir.y, uSunDir.z);
    float nr = dot(N, l), gr = dot(gN, l);
    if ((nr > 0. && gr > -.05) || any_ > 0.) {
      vec3 W;
      float t, a = ign(gl_FragCoord.xy + 43.) * 6.2831853;
      vec3 c = waterBounce(vW + gN * .02, vec2(a, ign2(gl_FragCoord.xy + 11.)), W, t);
      if (c.g > 1e-4) {
        c *= shimmer(W, t, vW.y - uWaterY) * mix(s.ao, 1., .3);
        direct += c * ((dif / PI + brdfSpec(N, V, l, F0, max(s.ro, .12)) * s.spec) * max(nr, 0.) * sat(gr * 8. + .5)
          + (any_ > 0. ? s.tr : vec3(0.)) / PI * max(-nr, 0.) * .6);
      }
    }
  }
  // the flashlight aimed at the water: its spot climbs the walls and trembles with the waves
  if (zv > 0 && uKind.z < .5 && uTorchCol.r > 0. && vW.y > uWaterY + .1 && uTorchPos.y > uWaterY) {
    vec3 l = vec3(uTorchPos.x, 2. * uWaterY - uTorchPos.y, uTorchPos.z) - vW;
    float d2 = dot(l, l);
    l *= inversesqrt(d2);
    float nr = dot(N, l), t = (vW.y - uWaterY) / max(-l.y, .02);
    vec3 W = vW + l * t, h = vec3(l.x, -l.y, l.z);
    if (nr > 0. && dot(gN, l) > -.05 && onWater(W)) {
      float cn = torchCone(dot(-h, uTorchDir), h);
      if (cn > .002) direct += uTorchCol * cn * torchVis1(W + vec3(0., .015, 0.)) * bounce(vW, W)
        * (.02 + .98 * pow(1. - h.y, 5.)) * shimmer(W, t, vW.y - uWaterY) / (d2 + .5) * dif / PI * nr;
    }
  }
#endif
  // flashlight
  if (uTorchCol.r > 0.) {
    vec3 l = uTorchPos - vW;
    float d2 = dot(l, l);
    l *= inversesqrt(d2);
    float cn = torchCone(dot(-l, uTorchDir), l);
    if (cn > .001) {
      float t = sat(dot(N, l));
      if (t > 0. || any_ > 0.) {
        float sh = torchShadow(vW, gN, gl_FragCoord.xy);
        vec3 tc = uTorchCol * cn * sh / (d2 + .5);
        direct += tc * (dif / PI * t + brdfSpec(N, V, l, F0, max(s.ro, .09)) * t + (any_ > 0. ? s.tr : vec3(0.)) / PI
          * max(-dot(N, l), 0.) * .5);
      }
    }
    vec3 b = uBouncePos - vW;
    float bd = dot(b, b);
    b *= inversesqrt(bd + 1e-4);
    ind += probed * dif * uBounceCol * sat(dot(N, b) * .8 + .2) * sat(dot(uBounceN, -b) + .04) / (bd + .35);
  }
  // fires and lanterns
  bool glows = s.glow.r > 0.;
  for (int i = 0; i < 8; i++) {
    vec3 pc = uPtC[i];
    if (pc.r <= 0. || glows && (uVeiled >> i & 1) == 1) continue;
    vec3 l = uPtP[i].xyz - vW;
    float d2 = dot(l, l);
    if (d2 > uPtP[i].w * uPtP[i].w) continue;
    float dl = sqrt(d2);
    l /= dl;
    float at = ptFall(d2, i) * barrier(vW, uPtP[i].xyz);
    if (at <= 0.) continue;
    // light skimming a floor: the grain hides behind itself, its relief must not look embossed
    float gz = dot(gN, l);
    vec3 Nl = normalize(mix(gN, N, mix(.38, 1., smoothstep(0., .45, abs(gz)))));
    float t = sat(dot(Nl, l));
    if (any_ <= 0.) t *= smoothstep(-.02, .08, gz);
    if (t <= 0. && any_ <= 0.) continue; // its back to the lamp: a wall between them would let the light through
    float bs = found.a < 1. ? mix(lampVis(i, l, dl, gN, gl_FragCoord.xy), open_.x, found.a) : open_.x;
#ifndef BODY
    if (bs > 0. && t > 0. && uCapN > .5 && uPtP[i].w > 0.) bs *= bodyShadowT(vW, l, dl - .05);
#endif

    direct += pc * at * bs * (dif / PI * t + brdfSpec(Nl, V, l, F0, max(s.ro, mix(.12, .05, s.wet))) * t
      +(any_ > 0. ? s.tr : vec3(0.)) / PI * max(-dot(N, l), 0.) * .6);
    ind += probed * dif * pc * min(at, 1.) * .05;
  }
  // diffuse indirect
  Gi gi_ = giGet(lit, gN);
  vec3 E = giEval(gi_, N);
  // the relief faces the light of the rays, or turns away from it
  float reach = lum(found.rgb) / max(lum(giEval(gi_, gN)), 1e-6);
  E = mix(E, found.rgb * clamp(dot(way, N) / max(dot(way, gN), .15 * length(way) + 1e-6), 0., 2.), found.a);
  E *= uGIK;
  if (under) E *= exp(-vec3(.75, .38, .44) * dep * 1.1);
  ind += dif * E * s.ao;
  if (any_ > 0.) ind += s.tr * .45 * uGIK * giEval(gi_, -N);
  // specular indirect: probe fitted to the box of the room, weighted by the local light
  vec3 R = reflect(-V, N);
  vec3 sp, around = giEval(gi_, R);
  float k = s.ro;
  if (out_) {
    sp = mix(sky(R) * .6, uSkyHor * .4 * mix(1., .3, uNight), k);
  }
  else {
    vec3 el = textureLod(uEnv, R, 6.).rgb, e = ambient(zv, R, k, lum(el)), g = around;
    float rt = min((lum(g) + 1e-4) / (lum(el) + 1e-4), 2.);
    sp = mix(e * mix(min(rt, 1.3), rt, k), g, smoothstep(.55, .95, k));
    // a corner that receives little has little to mirror
    sp *= mix(1., clamp(reach, .15, 1.2), found.a * smoothstep(.1, .5, k));
    if (found.a > 0.) {
      // the rays know what is around for one polish and a flat surface: the ambient reflection tells the rest
      vec3 Rg = reflect(-V, gN);
      float turn = (lum(e) + 1e-4) / (lum(ambient(zv, Rg, POLISH, lum(textureLod(uEnv, Rg, 6.).rgb))) + 1e-4);
      mirrored_ *= clamp(turn, .4, 2.5);
      sp = mix(sp, mirrored_, found.a * smoothstep(.95, .55, k));
      around = mix(around, min(mirrored_, around * 1.5), found.a);
    }
  }
#ifdef WINDOWS
  if (s.film > .02 && zv > 0 && uRefl < .5) {
    vec4 w = mirrored(vW, V, N, s.ro, gl_FragCoord.xy);
    w.rgb *= mix(1., open_.y, found.a);
    sp = mix(sp, around * (1. - w.a) + w.rgb * mix(uOutdoorExposure, 1., .25), sat(s.film * 1.6));
  }
#endif
  if (s.wet > .02 && uRefl < .5) {
    bool m1 = abs(vW.y - MIRROR1) < abs(vW.y - MIRROR0);
    vec4 q = m1 ? uPlanM1 * vec4(vW, 1.) : uPlanM0 * vec4(vW, 1.);
    vec2 uv = nudge(q.xy / q.w, N.xz * vec2(.55, .35));
    vec3 pl = textureLod(uPlan, vec3(uv, m1 ? 1. : 0.), 0.).rgb;
    sp = mix(sp, pl, smoothstep(.02, .6, s.wet));
  }
  vec3 Fs = envBRDF(mix(F0, vec3(.085), s.wet), s.ro, nv);
  float so = sat(pow(nv + s.ao, exp2(-16. * s.ro - 1.)) - 1. + s.ao);
  vec3 is = sp * Fs * so;
  vec3 col = direct + ind + is;
  if (uKind.z > .5) col += s.tr - (pane ? is * .92 : vec3(0.));
  if (uKind.y > .5) {
    float f = sat(dot(gN, V));
    col += vC * uBulb * (.3 + .7 * f * f);
  }
  if (under && uRefl < .5) {
    float path = dep / max(V.y, .12), open_ = smoothstep(2.9, -2.1, threshold(vW));
    vec3 T = exp(-mix(WATER_VIEW[0], WATER_VIEW[1], open_)
      * min(path, mix(WATER_LOOK[0].x, WATER_LOOK[1].x, open_ * open_)));
    vec3 scat = mix(WATER_COLOUR[0], WATER_COLOUR[1], open_)
      * giRaw(vec3(vW.x, uWaterY + .4, vW.z), vec3(0., 1., 0.), 1.);
    col = col * T + scat * (1. - T) * 1.4;
  }
  float il = (lum(ind) + lum(is) * (1. - s.wet) * .6) * (.25 + .75 * probed); // the rays already know the corners
#ifdef BODY
  if (vC.z > .5) col += uTorchCol * vec3(1.6, 1.45, 1.15) * (.25 + 3. * pow(sat(dot(gN, V)), 6.));
#endif
  if (zv == 0) {
    col = mist(col, vW);
    col *= uOutdoorExposure;
  } else col *= pane ? uOutdoorExposure : under ? drownedExposure(vW) : uIndoorExposure;
  col += s.glow;
  oCol = vec4(max(col, 0.), sat(il / (lum(col) + 1e-5)));
#ifdef DECAL
  oCol.a = gAl;
#endif
}
`;
