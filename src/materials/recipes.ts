import type { Recipe } from './types';

/** Fallen plaster: the same edge for the wall and for the paint layers on top of it. */
const PEELING = /* glsl */ `
// fallen plaster: crisp ragged edge, the same for the wall and for the paint layers on top of it. l: level of detail
// of the noise at scale 1
float peelMask(vec2 uv, float y, float l) {
#define NL(f,o) textureLod(uNoise,uv*f+o,max(l+log2(f),0.))
  float end_ = textureLod(uSetA, vec3(uv * .667, S_limewashed_brick), max(l + .6, 2.6)).a;
  l = max(l, 2.7);
  float n = .42 * NL(.06, 0.).r + .3 * NL(.23, .4).g + .2 * NL(.9, 0.).g + .1 * NL(3.7, 0.).a,
    lv = .09 * smoothstep(1.5, .1, y) + .03 * smoothstep(5., 9., y) - .015;
  return n + lv + .05 * (textureLod(uSetA, vec3(uv * .667, S_limewashed_brick), max(l + 2.1, 5.)).a - .5) + .006 * (end_ - .5);
}
float peelLod(vec2 uv) {
  return log2(max(length(dFdx(uv)), length(dFdy(uv))) * 1024. + 1e-6);
}
`;

/** Computed tiles: joint, rounded edges, random draw per tile. */
export const TILING = /* glsl */ `
struct Tile {
  float m;
  vec2 nb;
  vec2 id;
  vec4 h;
  float w;
};
Tile tile(vec2 uv, float s) {
  Tile t;
  vec2 g = uv / s;
  t.id = floor(g);
  vec2 f = g - t.id - .5, a = abs(f);
  vec2 fw = fwidth(g);
  t.w = max(fw.x, fw.y);
  vec2 e = .5 - a;
  float d = min(e.x, e.y);
  float cr = length(max(a - .44, 0.));
  d = min(d, .06 - cr);
  t.m = mix(smoothstep(.012 - t.w * .5, .026 + t.w * .5, d), .93, smoothstep(.25, .7, t.w));
  t.nb = sign(f) * smoothstep(vec2(.085), vec2(.012), e) * (1. - smoothstep(.08, .35, t.w));
  t.h = h42(t.id + 17.);
  return t;
}
`;

/** Aggregate concrete floor. litter: dead leaves and soil gather where the `litter` hook says. */
const floor = (litter: boolean) => /* glsl */ `
  // floors: aggregate concrete, fine embedded rubble, soil, expansion joints; then ochre dust, moss, stains and small
  // chips
  vec2 uv = vUv;
  frame(uv);
  uv = plx(uv, S_aggregate_concrete, .62, .012);
  setVar(S_aggregate_concrete, uv * .62, a, b);
  vec2 o4 = gOf;
  vec4 a2, b2, a3, b3;
  setVar(S_fine_rubble, uv * .75 + .3, a2, b2);
  vec2 o5 = gOf;
  setTex(S_soil, uv * .7, a3, b3);
  float n0 = nz(uv * .047 + .13).r, n1 = nz(uv * .15 + .4).g, n2 = nz(uv * .52 + .1).g, n3 = nz(uv * 1.9).a,
    n4 = nz(uv * .13 + .6).g;
  float kept = ${litter ? 'litter(vW)' : '0.'};
  float d = hb(smoothstep(.47, .62, nz(uv * .085).r * .5 + nz(uv * .36).g * .35 + n3 * .15 + .2 * kept), a.a, a2.a, .14);
  float e = hb(smoothstep(.46, .66, n4 * .6 + nz(uv * .7).a * .4 + .17 * kept), mix(a.a, a2.a, d), a3.a * .5 + .35, .2)
    * .9;
  vec2 j = abs(fract(uv / vec2(2.4, 2.17) + .31) - .5);
  float jw = max(fwidth(uv.x), fwidth(uv.y)) * .3;
  float jt = (1. - smoothstep(.0015, .0032 + jw, .5 - max(j.x, j.y))) * (.35 + .65 * nz(uv * .6 + .2).g);
  vec3 m4 = textureLod(uSetA, vec3(uv, S_aggregate_concrete), 9.).rgb;
  vec3 c = des(mix(m4, a.rgb, .46), .25) * vec3(1.27, 1.17, 1.);
  c = mix(c, des(a2.rgb, .15) * vec3(1.05, .95, .82), d);
  c = mix(c, des(a3.rgb, .3) * vec3(.62, .49, .35), e);
  float hh_ = mix(mix(a.a, a2.a, d), a3.a, e);
${
  litter
    ? `  // rotten leaves, twigs and soil
  vec4 a4, b4;
  setTex(S_dead_leaves, uv * .62 + .17, a4, b4);
  float li = hb(smoothstep(.46, .71, kept * .62 + n1 * .34 + n2 * .2 + n3 * .1), hh_ * .7, a4.a, .1);
  c = mix(c, des(a4.rgb, .25) * vec3(.86, .78, .66), li);
  hh_ = mix(hh_, a4.a, li);
`
    : ''
}  float cr = 1. - hh_;
  // ochre dust in the hollows, moss near the windows and the damp, old stains with crisp edges
  float oc = smoothstep(.46, .72, nz(uv * .21 + .77).g * .78 + n3 * .12 + cr * .1);
  c = mix(c, (c * .6 + .055) * vec3(1.2, .91, .6), oc * .62);
  float mo = smoothstep(.55, .7, nz(uv * .11 + .35).r * .45 + n2 * .25 + n3 * .12 + cr * .2
    +moss(vW));
  c = mix(c, vec3(.085, .09, .03) * (.45 + 1.3 * hh_), mo * .85);
  s.alb = c * mix(vec3(.9, .8, .68), vec3(1.), smoothstep(.35, .7, nz(uv * .11 + .3).r))
    * (.58 + .55 * nz(uv * .19).g) * (1. - .35 * dampness(vW));
  s.alb *= 1. - .6 * jt;
  s.ro = mix(mix(b.z, b2.z, d), .95, max(e, oc));
  s.n = tn(mix(mix(b.xy * .92, b2.xy * 1.45, d), b3.xy, e));
  s.ao = mix(mix(b.w, b2.w, d), 1., e) * (1. - .5 * jt);
${
  litter
    ? `  s.ro = mix(s.ro, .95, li);
  s.n = normalize(mix(s.n, tn(b4.xy * 1.2), li));
  s.ao = mix(s.ao, b4.w, li);
`
    : ''
}  float st = smoothstep(.545, .6, n4 * .55 + n2 * .25 + n3 * .2);
  s.alb *= 1. - .5 * st;
  s.ro = mix(s.ro, .62, st * .6);
  gMic = d > .5 ? micro(S_fine_rubble, uv * .75 + .3 + o5, .75, a2.a, .016) : micro(S_aggregate_concrete, uv * .62 + o4, .62, a.a, .0075);
  gMic = mix(gMic, 1., e);
  float dm;
  float w = puddle(vW, .5 - hh_ + jt * .8, dm);
  s.alb *= mix(1., .4, dm);
  s.ro = mix(s.ro, .25, dm * .85);
  s.n = normalize(mix(s.n, gN, dm * .65));
  s.film = dm;
  chips(s, vUv, (.05 + sat((n0 * .3 + n1 * .45 + n2 * .25 - .5) * 5.)) * (1. - w));
  s.alb *= mix(1., .6, w);
  s.ro = mix(s.ro, .02, w);
  s.wet = w;
  s.n = normalize(mix(s.n, vec3(0., 1., 0.), w));
  s.ao = mix(s.ao, 1., w);
  gMic = mix(gMic, 1., w);
`;

/**
 * Recipe library. A recipe fills S (colour, relief, roughness, metal, cavities, water) from the scans and the wear.
 * S_<name> is the scan assets/scans/<name>.bin: it is loaded as soon as a material of the level uses it.
 */
export const RECIPES: Record<string, Recipe> = {
  /** Brick wall under falling plaster: crisp ragged edge, streaks, soot, moss at the base. */
  peeling_wall: {
    functions: PEELING,
    surface: /* glsl */ `
  // walls: flaking limewash over old brick, streaks under the roof and the windows, moss at the base and near the
  // water
  vec2 uv = vUv;
  float y = vW.y;
  frame(uv);
  uv = plx(uv, S_limewashed_brick, .667, .012);
  vec4 a0, b0, a2, b2;
  setVar(S_limewashed_brick, uv * .667, a0, b0);
  vec2 o0 = gOf;
  setVar(S_brick, uv * .4, a2, b2);
  vec2 o2 = gOf;
  float pl = peelLod(uv), p0 = peelMask(uv, y, pl), pw = max(fwidth(p0) * .7, .0016),
    k = smoothstep(.535 - pw, .535 + pw, p0);
  float ch = nz(uv * .11 + .31).g;
  vec3 c = des(a0.rgb, .3) * mix(vec3(1.18, 1.12, .99), vec3(.92, .89, .81), smoothstep(.35, .7, ch));
  float h0 = a0.a;
  vec3 br = a2.rgb * mix(vec3(1.42, 1.18, 1.0), vec3(1.05, .96, .88), smoothstep(.4, .72, nz(uv * .17 + .8).r));
  float rim_ = smoothstep(.47, .53, p0) * (1. - k);
  c = mix(c, des(a0.rgb, .15) * .95, rim_ * .6);
  vec2 nn = mix(b0.xy, b2.xy, k);
  float lift = (1. - smoothstep(.0, .013, abs(p0 - .531))) * smoothstep(3.2, 1.2, pl);
  if (lift > .01) {
    vec2 e = vec2(.007, 0.);
    vec2 g = vec2(peelMask(uv + e.xy, y, pl) - peelMask(uv - e.xy, y, pl), peelMask(uv + e.yx, y + e.x, pl)
      -peelMask(uv - e.yx, y - e.x, pl));
    nn += g / (length(g) + .004) * lift * .6;
  }
  s.alb = mix(c, br, k);
  s.ro = mix(b0.z, b2.z, k);
  s.ao = mix(b0.w, b2.w, k);
  s.ao *= 1. - .5 * k * smoothstep(.02, .0, p0 - .535);
  float dr = nz(vec2(uv.x * .62, uv.y * .035)).g, dr2 = nz(vec2(uv.x * 2.3 + .2, uv.y * .06)).a;
  float st = smoothstep(.5, .74, dr) * .7 + smoothstep(.56, .8, dr2) * .5;
  st *= .25 + .75 * smoothstep(.3, .75, nz(uv * .052 + .5).r);
  s.alb *= mix(vec3(1.), vec3(.36, .33, .29), sat(st) * .8);
  float soot = smoothstep(.45, .8, nz(uv * .09 + .2).r);
  s.alb *= 1. - .2 * soot;
  float leak = smoothstep(.55, .8, nz(vec2(uv.x * .13, .4)).r) * smoothstep(2.6, 6.4, y);
  s.alb = mix(s.alb, s.alb * vec3(.42, .36, .26), leak);
  float hu = dampness(vW), damp = smoothstep(.85 + .9 * hu, .0, y + .35 * nz(uv * .4).g)
    * step(-.1, y);
  s.alb *= 1. - .45 * damp;
  s.ro = mix(s.ro, .5, damp * .5);
  s.alb = mix(s.alb, vec3(.045, .062, .022) * (.6 + a0.a), damp * smoothstep(.46, .72, nz(uv * .6).g + .1 * hu)
    * .8);
  s.n = tn(nn * 1.2);
  gMic = k > .5 ? micro(S_brick, uv * .4 + o2, .4, a2.a, .016) : micro(S_limewashed_brick, uv * .667 + o0, .667, h0, .012);
`,
  },
  /** Moulded stone, copings, sills. */
  stone: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  setVar(S_grey_plaster, uv * .7, a, b);
  gMic = micro(S_grey_plaster, uv * .7 + gOf, .7, a.a, .006);
  float g = nz(uv * .35).g, g2 = nz(uv * 1.9).a;
  vec4 a3, b3;
  setTex(S_cracked_plaster, uv * .75, a3, b3);
  float pk = net(smoothstep(.46, .66, nz(uv * .21 + .1).g * .62 + nz(uv * .9 + .3).g * .38), hl(S_grey_plaster, uv * .7),
    hl(S_cracked_plaster, uv * .75));
  vec3 base = mix(des(a.rgb, .2) * vec3(1.25, 1.13, .98), des(a3.rgb, .35) * .88, pk) * vC;
  b = mix(b, b3, pk);
  s.ro = b.z;
  float dirt = smoothstep(.42, .78, g * .65 + g2 * .35);
  float dr = nz(vec2((vW.x + vW.z) * .8, vW.y * .07)).g;
  dirt = max(dirt, smoothstep(.52, .78, dr) * .85);
  s.alb = mix(base, base * vec3(.3, .25, .19), dirt * .8);
  s.ro = mix(s.ro, .9, dirt * .7);
  float mo = smoothstep(.55, .75, nz(vW.xz * .28 + vW.y * .2).g + .12 * dampness(vW))
    * sat(gN.y + .35);
  s.alb = mix(s.alb, vec3(.045, .07, .02) * (.5 + a.a), mo * .6);
  s.n = tn(b.xy * 1.1);
  s.ao = b.w;
  addDust(s, .5);
`,
  },
  /** Dark painted iron, specks of rust. */
  painted_iron: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  setTex(S_rusted_sheet, uv * .9, a, b);
  float r = smoothstep(.4, .62, nz(uv * .55 + vW.zy * .03).g * .6 + (1. - a.b * 3.) * .4);
  s.alb = mix(vC * vec3(.07, .082, .076) * (.6 + a.a), a.rgb * vec3(.95, .8, .68), r);
  s.ro = mix(.45, .9, r);
  s.n = tn(b.xy * mix(.5, 1., r));
  s.ao = b.w;
  addDust(s, .8);
`,
  },
  /** Cast iron: fine grain, a little rust in the hollows. The tint of the mesh sets how polished it looks. */
  cast_iron: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setTex(S_rusted_sheet, uv * 1.5, a, b);
  setTex(S_grey_plaster, uv * 3.3, a2, b2);
  float r = smoothstep(.44, .7, nz(uv * .8 + vW.xz * .05).g * .62 + (1. - a.b * 3.) * .34);
  s.alb = mix(vC * vec3(.235, .215, .195) * (.55 + .75 * a2.a), a.rgb * vec3(.92, .7, .55), r * .85);
  s.ro = mix(.4 + .18 * a2.a, .88, r);
  s.me = .3 * (1. - r);
  s.n = tn(b2.xy * .32 + b.xy * .7 * r);
  s.ao = b.w;
  addDust(s, .35);
`,
  },
  /** White painted pipe, active rust. */
  rusty_pipe: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setTex(S_rusty_painted_metal, uv * 1.05 + vH, a, b);
  setTex(S_rusted_sheet, uv * 1.3, a2, b2);
  float rs = sat((a.r - a.b) * 2.6 - .12);
  float r = sat(rs * .8 + smoothstep(.47, .56, nz(uv * .9 + vW.y * .11).g * .55 + (1. - a.a) * .45));
  s.alb = mix(vC * des(a.rgb, .45) * vec3(1.05, 1.02, .96),
    mix(a.rgb * vec3(.5, .36, .3), a2.rgb * vec3(1.35, .85, .6), .55), r);
  s.ro = mix(.32, .88, r);
  s.n = tn(mix(b.xy * .6, b2.xy * 1.3, r));
  s.ao = mix(1., b2.w, r);
  addDust(s, .3);
`,
  },
  /** Old bare wood. */
  worn_wood: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  setTex(S_brown_planks, uv * vec2(.55, .55) + vH * 3.7, a, b);
  s.alb = a.rgb * vC * 2.15;
  s.alb = mix(s.alb, des(s.alb, .7) * 1.15, .5 * nz(uv * .2).g);
  s.ro = max(b.z, .6);
  s.n = tn(b.xy * 1.35);
  s.ao = b.w;
  s.alb *= 1. - .3 * smoothstep(.5, .8, nz(uv * .4 + .7).r);
  addDust(s, .5);
`,
  },
  /** Wood with peeling paint: doors, frames. */
  painted_wood: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  if (vUv.x < 48. && abs(gN.y) < .5) uv = uv.yx; // vertical wood grain on doors and frames
  frame(uv);
  setTex(S_peeling_painted_wood, uv * 1.3, a, b);
  vec4 a2, b2;
  setTex(S_brown_planks, uv * .6, a2, b2);
  float wd = smoothstep(.0, .05, a.r - a.b) * .8 + .35 * smoothstep(1.1, .0, vW.y);
  float m = nz(uv * vec2(.13, .75)).g * .6 + nz(uv * vec2(.7, 3.1) + .4).a * .4;
  float c = sat(wd * smoothstep(.3, .55, m) + smoothstep(.6, .68, m));
  s.alb = mix(vC * (.55 + .9 * a.a) * (1. - .45 * smoothstep(.5, .8, nz(vec2(uv.x * .4, uv.y * .09)).g)),
    mix(a.rgb * vec3(1.2, 1., .85), a2.rgb * 1.4, .5), c);
  s.ro = mix(.42, .88, c);
  s.n = tn(b.xy * 1.1);
  s.ao = b.w;
  s.alb *= 1. - .3 * smoothstep(.5, .8, nz(uv * .4 + .7).r);
  addDust(s, .5);
`,
  },
  /** Aggregate concrete floor: embedded rubble, soil, joints, puddles, small chips. Damp, it mirrors the windows. */
  concrete_floor: { surface: floor(false) },
  /** The same, with dead leaves, twigs and soil where the `litter` hook puts them: along walls, in corners. */
  littered_floor: { surface: floor(true) },
  /** Formed concrete, streaks. */
  concrete: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  setVar(S_formed_concrete, uv * .5, a, b);
  gMic = micro(S_formed_concrete, uv * .5 + gOf, .5, a.a, .006);
  float g = nz(uv * .16).g, dr = nz(vec2((vW.x + vW.z * .8) * .9, vW.y * .08)).g;
  s.alb = a.rgb * vC * vec3(1.75, 1.6, 1.4);
  s.alb *= 1. - .6 * smoothstep(.48, .78, dr) * sat(1. - abs(gN.y));
  vec4 a2, b2;
  setTex(S_cracked_plaster, uv * .7, a2, b2);
  float pk = net(smoothstep(.52, .7, nz(uv * .2 + .4).g * .62 + nz(uv * .9).g * .38), hl(S_formed_concrete, uv * .5),
    hl(S_cracked_plaster, uv * .7));
  s.alb = mix(s.alb, des(a2.rgb, .4) * .7 * vC, pk);
  s.alb = mix(s.alb, vec3(.2, .085, .035), smoothstep(.68, .84, nz(uv * .5).g) * .5);
  s.alb *= .7 + .6 * g;
  s.ro = b.z;
  s.n = tn(mix(b.xy, b2.xy, pk) * 1.2);
  s.ao = mix(b.w, b2.w, pk);
  addDust(s, .7);
`,
  },
  /** Underside of a plank roof, water stains. */
  roof_battens: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setTex(S_brown_planks, uv.yx * vec2(.5, .5), a, b);
  setTex(S_peeling_painted_wood, uv.yx * vec2(.8, .8), a2, b2);
  float bd = abs(fract(uv.x * 5.) - .5);
  float jn = smoothstep(.47, .495, bd) * (1. - smoothstep(.05, .3, fwidth(uv.x * 5.)));
  vec4 h = h42(vec2(floor(uv.x * 5.), floor(uv.y / 2.17)));
  float pl = smoothstep(.45, .6, nz(uv * .12 + .1).r * .5 + nz(uv * .63).g * .3 + (1. - a2.a) * .2);
  s.alb = vC * mix(vec3(.3, .25, .18) * (.5 + a2.a), a.rgb * vec3(1.6, 1.25, 1.), pl) * (.75 + .5 * h.x);
  s.alb *= 1. - .7 * jn;
  float lk = smoothstep(.52, .72, nz(uv * .055 + .7).r);
  s.alb = mix(s.alb, vec3(.045, .034, .024) * (.5 + a.a), lk * .75);
  s.ro = .85;
  s.n = tn(mix(b2.xy, b.xy, pl).yx);
  s.ao = b.w * (1. - .4 * jn);
`,
  },
  /** Cut stone going down into the water: algae, dark band at the waterline. */
  submerged_stone: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  uv = plx(uv, S_cut_stone, .5, .012);
  setVar(S_cut_stone, uv * .5, a, b);
  gMic = micro(S_cut_stone, uv * .5 + gOf, .5, a.a, .008);
  float g = nz(uv * .31).g, g2 = nz(uv * 1.7).a, h = vW.y - uWaterY;
  s.alb = des(a.rgb, .35) * vec3(1.44, 1.42, 1.36) * (.75 + .5 * g);
  float al = smoothstep(.34, .0, h + .22 * (g - .5) + .1 * (g2 - .5)), no = smoothstep(.5, .12, h + .16 * (g2 - .5))
    * smoothstep(-.12, .06, h);
  s.alb = mix(s.alb, mix(vec3(.058, .050, .032), vec3(.046, .056, .026), smoothstep(-.25, .15, h)) * (.5 + 1.2 * a.a),
    al * .8);
  s.alb *= 1. - .6 * no;
  s.ro = mix(b.z, .42, sat(al + no) * .75);
  s.n = tn(b.xy * 1.25);
  s.ao = b.w;
  s.alb *= 1. - .4 * smoothstep(.5, .78, nz(vec2((vW.x + vW.z) * .9, vW.y * .12)).g);
`,
  },
  /** Scanned wood, plank by plank. Choose the scan with `layer` and its brightness with `tone`. */
  wood: {
    surface: /* glsl */ `
  // scanned wood, plank by plank: uLayer carries the scan, uTone its brightness. Grain, knots and roughness from the
  // scan; dust on top, damp near the water and under the holes
  vec2 uv = vUv;
  frame(uv);
  float l = uLayer;
  a = texture(uSetA, vec3(uv, l), LB);
  b = texture(uSetB, vec3(uv, l), LB);
  b.xy = b.xy * 2. - 1.;
  vec3 w3 = PW;
  vec2 q = abs(gN.y) > .6 ? w3.xz : abs(gN.x) > .6 ? w3.zy : w3.xy;
  float g = nz(q * .37 + vC.g * 3.).g, g2 = nz(q * 2.3).a, dr = nz(vec2((w3.x + w3.z) * 1.3, w3.y * .11)).g;
  s.alb = a.rgb * vC * uTone;
  s.alb = mix(s.alb, des(s.alb, .55) * 1.12, smoothstep(.4, .7, g) * .6);
  s.alb *= 1. - .34 * smoothstep(.52, .78, dr) * sat(1. - abs(gN.y) * 1.4) * smoothstep(.44, .66,
    nz(vec2((w3.x + w3.z) * .17 + vC.g, .3)).r);
  s.ro = max(b.z, .55);
  float hu = smoothstep(1.1, -.3, vW.y + .5 * g) * dampness(vW);
  s.alb *= 1. - .45 * hu;
  s.ro = mix(s.ro, .42, hu * .6);
  s.alb = mix(s.alb, vec3(.05, .066, .024) * (.6 + a.a), hu * smoothstep(.45, .7, g * .6 + g2 * .4) * .7);
  s.n = tn(b.xy * 1.35);
  s.ao = b.w;
  addDust(s, .55 * dust(vW));
`,
  },
  /** Pool bed: silt and pebbles. */
  silt: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setVar(S_pebbles, uv * .5, a, b);
  setTex(S_soil, uv * .6, a2, b2);
  float g = nz(uv * .21).g;
  float k = net(smoothstep(.40, .62, g * .7 + .3 * nz(uv * .9).g), a.a, a2.a);
  s.alb = mix(a.rgb * vec3(.62, .62, .52), des(a2.rgb, .3) * vec3(.55, .52, .40), k);
  s.alb = mix(s.alb, vec3(.047, .050, .028), .35);
  s.ro = .8;
  s.n = tn(mix(b.xy * 1.2, b2.xy, k));
  s.ao = mix(b.w, 1., k);
`,
  },
  /** Mossy cobbles going down into the water, silt at the bottom. */
  cobbles: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  uv = plx(uv, S_mossy_pavers, .5, .02);
  setVar(S_mossy_pavers, uv * .5, a, b);
  gMic = micro(S_mossy_pavers, uv * .5 + gOf, .5, a.a, .012);
  vec4 a2, b2;
  setTex(S_soil, uv * .7, a2, b2);
  float g = nz(uv * .27).g, g2 = nz(uv * 1.5).a, h = vW.y - uWaterY;
  float green = smoothstep(.02, .12, a.g - a.r);
  vec3 c = mix(a.rgb * vec3(1., .96, .9),
    mix(vec3(.10, .078, .05), a.rgb * vec3(.8, .72, .55), smoothstep(.9, .1, h + .4 * (g - .5))), green);
  float va = netw(smoothstep(.62, .42, g * .6 + g2 * .2 + .55 * smoothstep(-.55, .55, h) + .2 * a.a), a.a, a2.a, .04);
  c = mix(c, des(a2.rgb, .25) * vec3(.48, .42, .33), va);
  s.ro = mix(b.z, .9, va);
  s.n = tn(mix(b.xy * 1.3, b2.xy, va));
  s.ao = mix(b.w, 1., va);
  float mo = smoothstep(.22, -.06, h + .16 * (g - .5) + .12 * (1. - a.a)),
    us = wear(vW);
  c = mix(c, vec3(.042, .049, .024) * (.5 + a.a), smoothstep(.0, -.35, h) * .7);
  s.alb = c * (1. - .5 * mo) * (1. - .35 * us);
  s.ro = mix(s.ro, .16, mo * .8);
  s.wet = 0.;
  s.n = normalize(mix(s.n, gN, mo * .4));
`,
  },
  /** Small modelled objects: fabric (FABRIC flag), leather, plastic, cardboard. `roughness` does the rest. */
  plain: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  setTex(S_grey_plaster, uv * 2.2, a, b);
  float g = nz(uv * 1.7 + vH).g;
  s.alb = vC * (.55 + .5 * g + .35 * a.a);
  s.ro = uRough;
#ifdef FABRIC
  vec2 wv = sin(uv * 900.);
  float fw = smoothstep(.6, .1, fwidth(uv.x) * 140.);
  s.n = tn(b.xy * .35 + wv * .12 * fw);
  s.alb *= 1. - .35 * smoothstep(.5, .75, nz(uv * .8 + .2).r);
  s.tr = vC * .35;
#else
  s.n = tn(b.xy * mix(.15, .8, uRough));
  float sc = smoothstep(.62, .8, nz(uv * 3.1).a);
  s.alb = mix(s.alb, s.alb * 1.5 + .04, sc * .4);
  s.ro = mix(s.ro, .7, sc * .5);
#endif
  s.me = uMetal;
  s.alb = mix(s.alb, vec3(.15, .115, .08), .35 * smoothstep(.45, .75, nz(uv * .6 + vW.xz * .1).g));
  addDust(s, .6);
`,
  },
  /**
   * Rope or cable: three strands that turn, yarns across them. Texture coordinates: length in turns, then angle from 0
   * to 1. `metal` and `roughness` make a steel cable of it.
   */
  rope: {
    surface: /* glsl */ `
  frame(vUv);
  float ph = 3. * (vUv.y - vUv.x), k = fract(ph) - .5, f = smoothstep(.85, .22, fwidth(ph)),
    y = sqrt(max(1. - 3.5 * k * k, 0.)), q = (vUv.y * 3. + vUv.x * 4.) * 6.,
    yarn = sin(q * 6.2832) * smoothstep(.6, .15, fwidth(q)), g = nz(vUv * vec2(.11, .9)).g;
  s.n = tn(vec2(-.5, 1.) * k * 2.3 * f + vec2(.12, .05) * yarn);
  s.alb = vC * (.62 + .75 * g) * mix(.74, .24 + .84 * y, f) * (1. + .13 * yarn);
  s.ro = uRough;
  s.me = uMetal * (.5 + .5 * y);
  s.ao = mix(.8, .3 + .7 * y, f);
`,
  },
  /** Printed or written paper: the image is the uniform uTex. Light crosses it. */
  paper: {
    doubleSided: true,
    surface: /* glsl */ `
  frame(vUv);
  float g = nz(vUv * 1.9).g;
  s.alb = texture(uTex, vUv, -.5).rgb * vC * (.78 + .32 * g);
  s.n = tn((vec2(nz(vUv * 7.).g, nz(vUv * 7. + .37).g) - .5) * .3);
  s.ro = .86;
  s.tr = s.alb * vec3(.42, .36, .26);
#ifdef MOVER
  float mo = uWaterY - vW.y > -.016 && water(vW) > 0 ? smoothstep(.016, .004, vW.y - uWaterY) : 0.;
  s.alb *= 1. - .5 * mo;
  s.ro = mix(s.ro, .3, mo);
#endif
`,
  },
  /** Candle wax: light sinks into it. */
  wax: {
    surface: /* glsl */ `
  s.alb = vC * (.85 + .25 * nz(vUv * 9.).g);
  s.n = normalize(gN + vec3(0., .45, 0.));
  s.ro = .34;
  s.tr = vC * .5;
`,
  },
  /**
   * Debris: original skin on one side, fresh break on the other (BREAK flag: 0 brick, 1 concrete, 2 tile, 3 plaster).
   */
  masonry_chip: {
    flags: { BREAK: 1 },
    surface: /* glsl */ `
  // chips: original skin on one side, fresh break on the other. BREAK 0 brick, 1 concrete, 2 tile, 3 plaster
  bool fr = vUv.x > 4.;
  vec2 uv = vUv - (fr ? vec2(8., 0.) : vec2(0.)) + vec2(vH * 7., fract(vH * 13.) * 5.);
  frame(uv);
  float g = nz(uv * 1.3 + .4).g, g2 = nz(uv * 6.).a;
#define REL(l,u) (a.rgb/max(lum(textureLod(uSetA,vec3(u,l),8.).rgb),.03))
#if BREAK == 0
  if (fr) {
    setTex(S_aggregate_concrete, uv * 1.7, a, b);
    s.alb = des(vC, .05) * vec3(1.18, 1.05, .95) * mix(vec3(1.), des(REL(S_aggregate_concrete, uv * 1.7), .8), .8);
    s.n = tn(b.xy * 1.5);
  }
  else {
    setTex(S_grey_plaster, uv * 1.5, a, b);
    s.alb = vC * mix(vec3(1.), REL(S_grey_plaster, uv * 1.5), .9);
    vec4 a2, b2;
    setTex(S_formed_concrete, uv * 1.3, a2, b2);
    float mo = hb(smoothstep(.5, .66, nz(uv * 2.3 + vH).g * .6 + g2 * .4), a.a, a2.a, .12);
    s.alb = mix(s.alb, a2.rgb * vec3(1.25, 1.15, 1.), mo);
    b = mix(b, b2, mo);
    s.n = tn(b.xy * 1.4);
  }
  s.ro = max(b.z, .75);
#elif BREAK == 1
  if (fr) {
    setTex(S_aggregate_concrete, uv * 1.05, a, b);
    s.alb = vC * mix(vec3(1.), REL(S_aggregate_concrete, uv * 1.05), .95);
    s.n = tn(b.xy * 1.7);
  }
  else {
    float l = vH < .5 ? S_formed_concrete : S_grey_plaster;
    setTex(l, uv * 1.1, a, b);
    s.alb = vC * 1.1 * mix(vec3(1.), REL(l, uv * 1.1), .9);
    s.n = tn(b.xy * 1.3);
  }
  s.ro = max(b.z, .7);
#elif BREAK == 2
  setTex(S_grey_plaster, uv * (fr ? 2.2 : 1.4), a, b);
  if (fr) {
    s.alb = mix(vec3(.50, .43, .33), vec3(.42, .27, .19), step(.6, fract(vH * 5.))) * (.55 + .9 * a.a);
    s.ro = .9;
    s.n = tn(b.xy * 1.4);
  }
  else {
    float d = smoothstep(.42, .72, g * .6 + g2 * .4);
    float cr = smoothstep(.02, .0, abs(nz(uv * 2.2).g - .5)) * .35;
    s.alb = vC * (.9 + .2 * g2) * (1. - cr * .5);
    s.alb = mix(s.alb, vec3(.13, .105, .075), d * .7);
    s.ro = mix(.14, .7, d);
    s.n = tn(b.xy * .35);
  }
#else
  if (fr) {
    setTex(S_cracked_plaster, uv * 1.1, a, b);
    s.alb = des(REL(S_cracked_plaster, uv * 1.1), .4) * vec3(.40, .35, .28);
    s.n = tn(b.xy * 1.6);
    s.ro = .93;
  }
  else {
    float l = vC.g > vC.r ? S_green_paint : S_moldy_plaster;
    vec2 u2 = uv * (l == S_green_paint ? .9 : .8);
    setTex(l, u2, a, b);
    s.alb = vC * mix(vec3(1.), REL(l, u2), .95);
    s.n = tn(b.xy * 1.2);
    s.ro = l == S_green_paint ? .45 : .85;
    s.alb *= 1. - .45 * smoothstep(.45, .75, g);
  }
#endif
  s.ao = b.w;
  s.alb *= .72 + .4 * g;
  addDust(s, .45);
`,
  },
  /** Heap of rubble, soil and slabs, mixed by slope. */
  rubble: {
    surface: /* glsl */ `
  // heap of rubble: fine rubble, soil and broken slabs, mixed by height and slope
  vec2 uv = vW.xz;
  if (abs(gN.y) < .62) uv = abs(gN.x) > abs(gN.z) ? vW.zy : vW.xy;
  frame(uv);
  vec4 a2, b2, a3, b3;
  setVar(S_fine_rubble, uv * .95, a, b);
  setTex(S_soil, uv * .8, a2, b2);
  setTex(S_cut_stone, uv * .7, a3, b3);
  float k = hb(smoothstep(.42, .62, nz(uv * .5).g) * .8, a.a, a2.a, .2),
    k3 = hb(smoothstep(.52, .64, nz(uv * .33 + .6).g), a.a, a3.a, .12);
  s.alb = mix(des(a.rgb, .2) * vec3(.95, .86, .74), des(a2.rgb, .25) * vec3(.62, .54, .44), k);
  s.alb = mix(s.alb, des(a3.rgb, .25) * vec3(.9, .82, .7), k3);
  s.alb *= .6 + .7 * nz(uv * .8 + .3).g;
  s.ro = .95;
  s.n = tn(mix(mix(b.xy * 1.8, b2.xy * 1.3, k), b3.xy * 1.6, k3));
  s.ao = mix(mix(b.w, 1., k), b3.w, k3);
`,
  },
  /** Blades of grass. */
  grass: {
    doubleSided: true,
    flags: { SWAY: 1 },
    surface: /* glsl */ `
  s.alb = vC * (.5 + .8 * vUv.y);
  s.ro = .6;
  s.tr = vC * 1.1;
  s.ao = .35 + .65 * vUv.y;
`,
  },
  /** Trunk. */
  bark: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  setTex(S_brown_planks, uv * vec2(.8, 1.7), a, b);
  s.alb = a.rgb * vec3(1., .9, .75) * vC;
  s.ro = .9;
  s.n = tn(b.xy * 1.6);
`,
  },
  /** Terrain: short grass, leaves, soil, then pebbles at the water's edge. */
  shore: {
    surface: /* glsl */ `
  vec2 uv = vW.xz;
  frame(uv);
  vec4 a2, b2, a3, b3;
  setVar(S_dead_leaves, uv * .6, a, b);
  setTex(S_soil, uv * .5, a2, b2);
  setVar(S_pebbles, uv * .5, a3, b3);
  float g = nz(uv * .1).g, h = vW.y - uWaterY;
  float k = smoothstep(.35, .6, g), gl = net(smoothstep(.62, .16, h + .35 * (nz(uv * .33).g - .5)), max(a.a, .4),
    a3.a);
  s.alb = mix(mix(a.rgb, vec3(.085, .105, .032) * (.5 + a.a * 1.1), smoothstep(.42, .62, nz(uv * .23 + .4).g)),
    a2.rgb * vec3(.42, .40, .26), k * .6);
  s.alb = mix(s.alb, a3.rgb * vec3(1.15, 1.08, .98), gl);
  s.ro = .95;
  s.n = tn(mix(b.xy * 1.2, b3.xy * 1.4, gl));
  s.ao = mix(b.w, b3.w, gl);
  float mo = smoothstep(.12, -.02, h);
  s.alb *= 1. - .5 * mo;
  s.ro = mix(s.ro, .25, mo * .7);
  s.alb = mix(s.alb, vec3(.045, .055, .024), smoothstep(.0, -.8, h) * .6);
  gMic = woodShade(vW); // the woods stand behind
`,
  },
  /** Slates and lichen. */
  slate: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  setTex(S_grey_plaster, uv * 1.3 + vC.rg * 7., a, b);
  s.alb = vec3(.115, .122, .135) * vC * (.55 + .9 * a.a);
  float mo = smoothstep(.56, .74, nz(vW.xz * .31).g * .7 + nz(vW.xz * 2.1).a * .3);
  s.alb = mix(s.alb, vec3(.10, .11, .05), mo * .5 * step(0., gN.y));
  s.ro = .55;
  s.n = tn(b.xy * .8);
  s.ao = b.w;
`,
  },
  /** Wall painting, poster, sign: laid on a support and worn with it. */
  decal: {
    functions: PEELING + TILING,
    flags: { DECAL: 1 },
    surface: /* glsl */ `
  vec4 tx = texture(uTex, vUv, -.5);
  float al = tx.a;
  vec2 mq = abs(gN.x) > .5 ? vW.zy : vW.xy;
  frame(mq);
  setVar(S_grey_plaster, mq * .5, a, b);
  tx.rgb *= .7 + .6 * a.a;
  if (vC.r < .1) {
    vec2 q = mq;
    float p0 = peelMask(q, vW.y, peelLod(q)), pw = max(fwidth(p0) * .7, .0016);
    al *= 1. - smoothstep(.531 - pw, .531 + pw, p0);
    al *= 1. - .55 * smoothstep(.49, .53, p0) * smoothstep(.45, .6, nz(q * 2.7).g);
    al *= .62 + .38 * nz(q * .9).g;
    al *= 1. - .45 * smoothstep(.5, .78, nz(vec2(q.x * .62, q.y * .035)).g);
    s.n = tn(b.xy * 1.2);
  }
  else if (vC.r < .6) {
    vec2 q = vW.xy;
    float p0 = .5 * nz(q * .1 + .2).g + .35 * nz(q * .42).g + .15 * nz(q * 2.1).a;
    al *= 1. - smoothstep(.565, .575, p0);
    tx.rgb *= .75 + .5 * nz(q * .5).g;
    Tile t = tile(q, .1);
    tx.rgb *= mix(.55, 1., t.m);
    tx.rgb *= .86 + .28 * t.h.x;
    s.ro = .4;
    s.n = tn(t.nb * .3 + (t.h.zw - .5) * .05 + b.xy * .3);
  }
  else {
    float w = nz(vUv * 3. + vW.xz).g;
    al *= 1. - smoothstep(.68, .72, w);
    tx.rgb *= .7 + .45 * w;
    s.ro = .42;
    s.n = tn(b.xy * .25);
  }
  if (al < .012) discard;
  gAl = al;
  s.alb = tx.rgb;
  if (vC.r < .1) s.ro = .6;
`,
  },
  /** Flaking painted sheet metal. Colour: that of the mesh. */
  painted_metal: {
    surface: /* glsl */ `
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setTex(S_rusty_painted_metal, uv * 1.1, a, b);
  setTex(S_rusted_sheet, uv * 1.2, a2, b2);
  float m = nz(uv * .31 + .3).g * .5 + nz(uv * 1.7).a * .2 + (1. - a.a) * .3;
  float r = sat(smoothstep(.52, .6, m) + sat((a.r - a.b) * 2.4 - .3) * .7);
  s.alb = mix(vC * (.5 + .7 * des(a.rgb, .9).r * 1.6), a2.rgb * vec3(1.5, 1., .75), r);
  s.ro = mix(.36, .88, r);
  s.n = tn(mix(b.xy * .5, b2.xy * 1.2, r));
  s.ao = mix(1., b2.w, r);
  addDust(s, .5);
`,
  },
  /**
   * Flame or filament: burns with the point light it surrounds, takes its colour and goes out with it. Tinted, it
   * follows the lamp whose number the tint gives: `[lamp, 0, 0]` is a candle, its `uv.y` going from 0 at the foot to 1
   * at the tip; `[lamp, 0, glow]` is a bed of embers, from 0.5 (quiet) to 1 (bright).
   */
  flame: {
    flags: { FLAME: 1 },
    surface: /* glsl */ `
  s.alb = vec3(0.);
`,
  },
  /** Character: leather, fabrics, skin, flashlight. */
  body: {
    doubleSided: true,
    flags: { BODY: 1 },
    surface: /* glsl */ `
  // character: 0 oilcloth, 1 jersey, 2 denim, 3 shoes, 4 gloves, 5 flashlight, 6 skin, 7 hat. Reads with explicit
  // gradients: otherwise the Windows compiler unrolls the four branches and takes twenty more seconds on first launch
  int m = int(vC.x + .5);
  frame(vUv);
  float ao = vC.y / 255.;
  vec2 gx = dFdx(vUv), gy = dFdy(vUv);
  float l0 = log2(max(length(gx), length(gy)) * 1024. + 1e-6), kb = exp2(LB);
#define NZ(k) textureLod(uNoise,vUv*k,max(l0+log2(k),0.))
#define TX(l,k,o,g,A,B) A=textureGrad(uSetA,vec3(vUv*(k)+o,l),gx*(k)*(g),gy*(k)*(g));B=textureGrad(uSetB,vec3(vUv*(k)+o,l),gx*(k)*(g),gy*(k)*(g));B.xy=B.xy*2.-1.;
  if (m < 3) {
    TX(0., 1., 0., kb, a, b) vec4 c, d;
    float kc = 2.3968 / (m == 0 ? .22 : m == 1 ? .27 : .2), lc = m == 0 ? 2. : m == 1 ? 5. : 3.;
    TX(lc, kc, 0., 1., c, d) s.alb = a.rgb * mix(vec3(1.), c.rgb * 2., m == 0 ? .55 : .8);
    s.ro = sat(mix(b.z, b.z * .6 + d.z * .45, .6));
    vec2 pf = vUv * vec2(4.2, 6.1);
    float lf = max(l0 + 2.35, 0.), f0 = textureLod(uNoise, pf, lf).g;
    vec2 fo = vec2(textureLod(uNoise, pf + vec2(.0063, 0.), lf).g - f0, textureLod(uNoise, pf + vec2(0., .0092), lf).g
      -f0) * (m == 0 ? 4.6 : 3.);
    s.n = tn(b.xy * (m == 0 ? 1.5 : 1.35) + d.xy * (m == 0 ? .38 : m == 1 ? .8 : .6) - fo);
    s.ao = ao * mix(1., d.w, .5);
    if (m == 0) {
      s.spec = 1.1;
      s.alb *= .74;
    }
    if (m == 2) s.alb *= .52;
    float gr = NZ(3.1).g * .6 + NZ(11.).a * .4;
    s.alb *= .78 + .44 * gr;
  }
  else if (m == 4) {
    TX(4., 2.38095, .07, 1., a, b) float g = NZ(5.).g * .55 + NZ(17.).a * .45, la = lum(a.rgb * 2.);
    s.alb = vec3(.185, .118, .068) * pow(la, .8) * (.7 + .5 * g);
    float dt = smoothstep(.5, .72, g);
    s.alb = mix(s.alb, vec3(.080, .063, .047), dt * .5);
    // worked leather: deep creases, worn edges lighter
#define PLI(p) (abs(textureLod(uNoise,(p)*8.,max(l0+3.,0.)).g-.5)*1.7+abs(textureLod(uNoise,(p)*21.+.3,max(l0+4.39,0.)).a-.5)*.7)
    float h0 = PLI(vUv);
    vec2 gr = vec2(PLI(vUv + vec2(.0016, 0.)), PLI(vUv + vec2(0., .0016))) - h0;
    float us = smoothstep(.34, .62, h0) * smoothstep(.35, .6, g);
    s.alb = mix(s.alb, vec3(.29, .205, .135) * pow(la, .6), us * .4);
    s.ro = mix(mix(b.z * .95, .88, dt * .5), .5, us * .3);
    s.n = tn(b.xy * .95 - gr * 1.15);
    s.ao = ao * b.w * mix(.86, 1., smoothstep(0., .13, h0));
  }
  else if (m == 6) {
    s.alb = vec3(.30, .165, .105);
    s.ro = .55;
    s.ao = ao;
  }
  else {
    TX(1., 1., 0., kb, a, b) s.alb = a.rgb;
    s.ro = b.z;
    s.n = tn(b.xy);
    s.ao = ao * b.w;
    if (m == 5) {
      s.me = a.a > .5 ? a.a : 0.;
      float g = NZ(4.).g * .6 + NZ(19.).a * .4, k = smoothstep(.47, .7, g);
      s.alb = mix(s.alb * vec3(.80, .74, .66), vec3(.07, .055, .035), k * .6);
      s.ro = mix(s.ro, .85, k * .7);
    }
  }
`,
  },
  /** Scanned prop: colour, relief, roughness and metal from the scan, then dust and grime from the level. */
  prop: {
    props: true,
    flags: { CLOTH: 0 },
    surface: /* glsl */ `
  vec4 a0 = texture(uSetA, vec3(vUv, floor(vC.x + .5)), -.6);
  b = texture(uSetB, vec3(vUv, floor(vC.x + .5)), -.6);
  b.xy = b.xy * 2. - 1.;
  frame(vUv);
  s.alb = vC.z > 9. ? des(a0.rgb, .42) * (vC.z - 10.) : a0.rgb * (vC.z < 0. ? -vC.z * vec3(1., .64, .52) : vec3(vC.z));
  s.me = a0.a;
  s.ro = b.z;
  s.n = tn(b.xy);
  s.ao = b.w;
  // a part that moves takes its grime along: in the frame of its scan
#ifdef MOVER
  vec2 q = vUv * 1.7;
  float g = nz(q * .9).g * .6 + nz(q * 5.).a * .4, dr = nz(vec2(q.x * 2.1, q.y * .25)).g,
    fine = nz(vec2(q.x * 9., q.y * .8)).a;
#else
  vec2 q = abs(gN.y) > .6 ? vW.xz : abs(gN.x) > .6 ? vW.zy : vW.xy;
  float g = nz(q * .9 + vH).g * .6 + nz(q * 5.).a * .4, dr = nz(vec2((vW.x + vW.z) * 2.1 + vH, vW.y * .25)).g,
    fine = nz(vec2((vW.x + vW.z) * 9. + vH, vW.y * .8)).a;
#endif
  float dusty = vC.y;
  if (dusty > 1.) {
    dusty -= 1.; // thin cloth: light crosses it
    s.tr = s.alb * vec3(.6, .52, .4);
  }
  // stains, runs down the sides, and the dust that settles on what faces up
  float side = sat(1. - abs(gN.y) * 1.5), gr = sat(smoothstep(.44, .66, g) * .75 + (smoothstep(.5, .7, dr) * .7
    + smoothstep(.46, .82, fine) * smoothstep(.34, .62, g) * .7) * side) * (.35 + .6 * dusty), lies = smoothstep(.55, .95, gN.y) * sat(.35 + g) * dusty;
  s.alb = mix(s.alb, s.alb * vec3(.42, .34, .25) + vec3(.012, .009, .006), gr);
  s.alb = mix(s.alb, vec3(.15, .135, .112), lies * .45);
  s.ro = mix(s.ro, .88, max(gr * .7, lies * .7));
  s.me *= 1. - max(gr, lies) * .6;
  if (CLOTH > 0. && vC.x > CLOTH - .5 && vC.x < CLOTH + .5) {
    vec2 m = vUv * (vUv.y < .25 ? vec2(2.93, 6.) : vec2(3.7)) * 3.7, dx = dFdx(m) * .25, dy = dFdy(m) * .25,
      t = clamp(fract(m), .004, .996) * .25;
    float fw = smoothstep(.02, .004, max(length(dx), length(dy)));
    vec3 lu = vec3(.75 + t.x, t.y, CLOTH);
    s.alb *= mix(vec3(1.), textureGrad(uSetA, lu, dx, dy).rgb * 4.66, fw * .75);
    s.n = normalize(s.n + tn((textureGrad(uSetB, lu, dx, dy).xy * 2. - 1.) * .8) * fw * .6);
    if (vUv.y < .25) {
      vec2 t2 = vUv * vec2(3.7, 11.);
      float dirt = smoothstep(.45, .68, nz(t2 * vec2(.23, .9)).g * .55 + nz(t2 * vec2(2.1, .5) + .3).a * .45),
        ec = smoothstep(.5, .64, nz(t2 * .6 + .7).g) * .6;
      s.alb = des(s.alb, .66) * vec3(1.13, 1.05, .93);
      s.alb = mix(s.alb, vec3(.055, .05, .038), dirt * .6);
      s.alb = mix(s.alb, vec3(.23, .2, .155), ec * .35);
      s.tr = s.alb * vec3(.13, .12, .1);
    } else s.tr = s.alb * vec3(.62, .56, .45);
  }
  float du = sat((s.n.y - .35) * 1.8) * sat(nz(q * 1.7).g * 1.5 - .35 + .4 * nz(q * 11.).a) * dusty;
  s.alb = mix(s.alb, vec3(.21, .18, .14), du * .8);
  s.ro = mix(s.ro, .96, du);
  s.me *= 1. - du;
#ifdef MOVER
  float mo = vW.y < uWaterY + .02 && water(vW) > 0 ? smoothstep(.02, .0, vW.y - uWaterY) : 0.;
  s.alb *= 1. - .45 * mo;
  s.ro = mix(s.ro, .18, mo);
#else
  // a stone at the edge of the water is wet, up to a hand above it
  if (vW.y < uWaterY + .25 && water(vW) > 0) {
    float mo = smoothstep(.13, .0, vW.y - uWaterY - .12 * g);
    s.alb *= 1. - .5 * mo;
    s.ro = mix(s.ro, .3, mo);
  }
#endif
`,
  },
  /** Scanned foliage, cut out by its transparency. */
  foliage: {
    props: true,
    cutout: true,
    doubleSided: true,
    surface: /* glsl */ `
  vec3 lu = leafUv(vUv, vC);
  vec4 a0 = texture(uSetA, lu, -.6);
  if (a0.a < leafCut(lu.xy)) discard;
  b = texture(uSetB, lu, -.6);
  b.xy = b.xy * 2. - 1.;
  frame(vUv);
  vec3 c = a0.rgb;
#ifdef CELLS
  float k = vC.y;
  if (vC.x < -.5) c *= mix(vec3(.62, .72, .46), vec3(.82, .8, .44), vC.z * vC.z);
  else if (vC.x > 23.5 && vC.x < 29.5) c *= mix(vec3(.30, .44, .20), vec3(.46, .55, .22), vC.z * vC.z);
  else c = mix(c, c * vec3(.6, .5, .42), vC.z);
#else
  float k = vC.z;
  c = mix(c, des(c, .35) * vec3(1.12, .98, .8), vC.y);
#endif
  s.alb = c * k;
  s.ro = max(b.z, .45);
  s.tr = s.alb * vec3(2.1, 1.9, .7) * uMetal;
  s.n = tn(b.xy * 1.1);
  s.ao = mix(1., b.w, .7);
`,
  },
  /** Tinted bulb, lit by uBulb. */
  bulb: {
    flags: { BULB: 1 },
    surface: /* glsl */ `
  // string light bulbs: tinted glass by day, light at night (added in the shared material)
  s.alb = vC * .22 + .01;
  s.ro = .12;
  s.tr = vC * .8;
`,
  },
};
