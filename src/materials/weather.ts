import { n } from '../render/glsl/hooks';
import type { Weather } from './types';

const START = /* glsl */ `
  float l = abs(gN.x) > abs(gN.z) ? vW.z + .16 * vW.x : vW.x - .16 * vW.z, broad = nz(vec2(l * .085 + gN.x, vW.y * .10)).g,
    patches = nz(vec2(l * .31, vW.y * .37) + .4).a, fine = nz(vec2(l * 1.9, vW.y * 1.7)).g;
  vec3 c = s.alb;
`,
  ROOF = /* glsl */ `
void weather(inout S s) {${START}
  c = mix(c, vec3(.135, .140, .105) * (.6 + .8 * fine), smoothstep(.55, .72, broad * .6 + fine * .4) * .55);
  s.alb = c * (.80 + .45 * patches);
}
`,
  STONE = /* glsl */ `
// grey stone washed by the rain: runs under the ledges, black crust in the shelter, lichens, moss on the sills
void weather(inout S s, vec4 ledges, bool shore) {${START}
  float runs = nz(vec2(l * .83 + gN.z * .3, vW.y * .045)).g, under = 9.;
  c = mix(vec3(lum(c)) * vec3(1.03, 1., .94), c, .42)
    * mix(vec3(.80, .82, .84), vec3(1.10, 1.06, .98), smoothstep(.30, .68, broad));
  for (int i = 0; i < 4; i++) {
    float e = ledges[i] - vW.y;
    if (e > -.05) under = min(under, e);
  }
  under = under < 8. ? exp(-max(under, 0.) * .62) : 0.;
  float run = smoothstep(.40, .66, runs) * (.25 + .75 * under) * sat(1.2 - abs(gN.y) * 1.4),
    crust = smoothstep(.50, .74, patches * .55 + broad * .45) * (.35 + .65 * under);
  c *= mix(vec3(1.), vec3(.40, .41, .40), sat(run * .75 + crust * .55));
  c = mix(c, vec3(.27, .26, .21) * (.6 + .7 * fine), smoothstep(.63, .70, fine) * smoothstep(.45, .62, patches) * .55);
  float moss = sat(gN.y * 1.6 - .1) * smoothstep(.35, .6, fine + .15 * patches)
    + .55 * smoothstep(.52, .70, runs) * under * smoothstep(.4, .62, patches);
  c = mix(c, vec3(.050, .066, .024) * (.6 + .9 * fine), sat(moss) * .8);
  if (shore) {
    // dried mud in lines, then the algae at the present level
    float h = vW.y - uWaterY, wave = nz(vec2(l * .23, .7)).g * .35,
      lines = .5 + .5 * sin((h + wave * .4) * 21. + 6. * nz(vec2(h * .9, .1)).r);
    c = mix(c, vec3(.235, .225, .19) * (.72 + .28 * lines) * (.75 + .5 * fine),
      smoothstep(2.3, 1.3, h + wave) * smoothstep(.25, .55, h + wave) * .55);
    c = mix(c, vec3(.040, .046, .026) * (.6 + .8 * fine), smoothstep(.62, .18, h + wave * .8) * .88);
    s.ro = mix(max(s.ro, .72), .38, smoothstep(.35, .05, h + wave * .5));
  }
  s.alb = c;
}
`;

/** What years in the open air add to a recipe: functions, then the line that closes its body. */
export function weathering({ kind = 'stone', ledges = [], shore = false }: Weather): [functions: string, call: string] {
  if (kind === 'roof') return [ROOF, '\n  weather(s);\n'];
  const heights = Array.from({ length: 4 }, (_, i) => n(ledges[i] ?? -1e3));
  return [STONE, `\n  weather(s, vec4(${heights.join(', ')}), ${shore});\n`];
}
