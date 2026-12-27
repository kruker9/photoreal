import * as T from 'three';
import type { Uniforms } from '../level';
import { n } from './glsl/hooks';

/** Pattern of the light sent back by the water: size in metres (along the sun, across it), texels. */
const LENGTH = 16,
  WIDTH = 8,
  SIDE = 256,
  /** Heights above the water of its four slices, one per channel. */
  HEIGHTS = [0.8, 2.4, 5.5, 11];
/** Waves that join from one edge of the pattern to the other: wave vector, slope, pulsation. */
const WAVES = [2.6, 2.1, 1.7, 1.38, 1.12, 0.92, 0.75, 0.62, 0.51, 0.42, 0.35, 0.3].map((l, i) => {
  const a = i * 2.399963 + 0.6,
    x = (2 * Math.PI * Math.round((LENGTH / l) * Math.cos(a))) / LENGTH,
    y = (2 * Math.PI * (Math.round((WIDTH / l) * Math.sin(a)) || 1)) / WIDTH;
  return new T.Vector4(x, y, i < 3 ? 0.42 : i < 8 ? 0.47 : 0.36, 0.5 * Math.sqrt(9.81 * Math.hypot(x, y)));
});

/**
 * What stands between the water and p on the way of the light it sends back: a map drawn from under the water, along
 * that light. It sits in the free corner of the lamp shadows and keeps, for each point of the water, the height of the
 * first obstacle. r: blur in metres. A slanting ray climbs a wall as it slides along the water, hence the margin.
 */
const MIRROR = /* glsl */ `
uniform mat4 uMirror;
uniform vec4 uMirrorE; // height covered, size of a texel, margin per metre of blur, all in metres
float mirrorVis(vec3 p, vec2 j, float r) {
  float m = min(.02 + (r + uMirrorE.y) * uMirrorE.z, .4) / uMirrorE.x, s = 0.;
  int k = j.x < 0. ? 1 : 4;
  for (int i = 0; i < k; i++) {
    float a = j.x + 1. + float(i) * 2.399963, f = j.x < 0. ? 0. : sqrt((float(i) + j.y) / 4.) * r;
    vec3 q = (uMirror * vec4(p.x + cos(a) * f, p.y, p.z + sin(a) * f, 1.)).xyz;
    vec2 e = clamp(q.xy, .002, .998); // the blur steps over the edge of the pool; a lake goes on far from the level
    float b = textureLod(uTorchSh, vec2(.75, .25) + e * .25, 0.).r;
    s += b >= 1. || distance(e, q.xy) > .1 ? 1. : step(q.z - m, b);
  }
  // through a crack thinner than the blur, almost nothing goes: a few grains of light would look like a stain
  return k == 1 ? s : max(0., s * .5 - 1.);
}
`;

/**
 * The water sends the sun, the moon and the flashlight back to the walls and the ceiling. waterBounce: what reaches p
 * if the water is flat. W: point of the water, t: path from it, j: random angle and step, or j.x < 0 for a probe. shimmer: its average is 1.
 */
export const SHIMMER = (onWater: string, mirror: boolean, pattern = true) => /* glsl */ `${mirror ? MIRROR : ''}
${pattern ? 'uniform sampler2D uShimmer;' : ''}
uniform vec4 uShimmerA; // horizontal direction of the sun, 1 / size of the pattern
bool onWater(vec3 p) {
  return (${onWater}) && water(vec3(p.x, uWaterY - .02, p.z)) > 0;
}
vec3 waterBounce(vec3 p, vec2 j, out vec3 W, out float t) {
  vec3 S = uSunDir, l = vec3(S.x, -S.y, S.z);
  t = (p.y - uWaterY) / max(S.y, .03);
  W = p + l * t;
  // waves and the disc of the sun soften the edge of the water
  vec2 o = j.x < 0. ? vec2(0.) : vec2(cos(j.x), sin(j.x)) * sqrt(j.y);
  if (S.y < .03 || t < .05 || !onWater(W + vec3(o.x, 0., o.y) * (.03 + .012 * t))) return vec3(0.);
  vec3 c = uSunCol * (.02 + .9 * pow(1. - S.y, 5.)) * bounce(p, W) * barrier(p, W + vec3(0., .02, 0.));
  if (c.g <= 1e-5) return vec3(0.);
  ${mirror ? 'c *= mirrorVis(p, j, .02 + .01 * t);\n  if (c.g <= 1e-5) return vec3(0.);\n  ' : ''}return c * sunFilter(W + vec3(0., .02, 0.), .05 + .015 * t) * sunVisR(W + vec3(0., .05, 0.), j, .02 + .01 * t);
}
${pattern ? PATTERN : ''}`;
/** The longer the path, the more the disc of the sun softens the pattern. h: height above the water. */
const PATTERN = /* glsl */ `
float shimmer(vec3 W, float t, float h) {
  vec2 q = vec2(dot(W.xz, uShimmerA.xy), dot(W.xz, vec2(-uShimmerA.y, uShimmerA.x))) * uShimmerA.zw;
  float x = h < ${n(HEIGHTS[1])} ? (h - ${n(HEIGHTS[0])}) / ${n(HEIGHTS[1] - HEIGHTS[0])}
    : h < ${n(HEIGHTS[2])} ? 1. + (h - ${n(HEIGHTS[1])}) / ${n(HEIGHTS[2] - HEIGHTS[1])}
    : 2. + (h - ${n(HEIGHTS[2])}) / ${n(HEIGHTS[3] - HEIGHTS[2])};
  vec4 k = max(1. - abs(vec4(0., 1., 2., 3.) - clamp(x, 0., 3.)), 0.);
  float v = dot(textureLod(uShimmer, q, max(log2(t * ${n((0.0094 * SIDE) / WIDTH)}), 0.)), k);
  return mix(1., v, smoothstep(.05, .8, h));
}
`;

/** Rectangles of the water put together where they touch, so that the shader tests as few as possible. */
export function joined(sheets: readonly (readonly number[])[]): number[][] {
  const r = sheets.map((s) => s.slice(0, 4)),
    same = (a: number, b: number) => Math.abs(a - b) < 1e-3;
  for (let found = true; found;) {
    found = false;
    for (let i = 0; i < r.length && !found; i++)
      for (let j = 0; j < r.length && !found; j++) {
        const [a, b] = [r[i], r[j]];
        if (i === j) continue;
        const across = same(a[1], b[1]) && same(a[3], b[3]) && same(a[2], b[0]),
          along = same(a[0], b[0]) && same(a[2], b[2]) && same(a[3], b[1]);
        if (!across && !along) continue;
        r[i] = [a[0], a[1], b[2], b[3]];
        r.splice(j, 1);
        found = true;
      }
  }
  return r;
}

/**
 * Light that dances. A grid laid on the water is moved to where its waves send the light, at four heights; where it
 * folds, the light gathers. The steps of the player are in it: their rings show on the ceiling.
 */
export class Shimmer {
  private rt: T.WebGLRenderTarget;
  readonly scene = new T.Scene();
  private cam = new T.Camera();
  readonly material: T.ShaderMaterial;
  constructor(
    private r: T.WebGLRenderer,
    private G: Uniforms,
    /** Slope of the waves: 0.0125 for a covered pool. */
    slope = 0.0125,
  ) {
    this.rt = new T.WebGLRenderTarget(SIDE, SIDE, {
      type: T.HalfFloatType,
      minFilter: T.LinearMipmapLinearFilter,
      magFilter: T.LinearFilter,
      wrapS: T.RepeatWrapping,
      wrapT: T.RepeatWrapping,
      generateMipmaps: true,
      depthBuffer: false,
    });
    const nu = 96,
      nv = 144,
      grid: number[] = [],
      index: number[] = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) grid.push(i / nu, j / nv, 0);
    for (let j = 0; j < nv; j++)
      for (let i = 0; i < nu; i++) {
        const a = j * (nu + 1) + i,
          b = a + nu + 1;
        index.push(a, a + 1, b, b, a + 1, b + 1);
      }
    const g = new T.InstancedBufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(grid, 3));
    g.setIndex(index);
    g.instanceCount = 12; // four heights, three times along the sun: the light leaves the pattern on one side
    G.uShimmer = { value: this.rt.texture };
    G.uShimmerA = { value: new T.Vector4(1, 0, 1 / LENGTH, 1 / WIDTH) };
    const M = `vec2(${n(LENGTH)}, ${n(WIDTH)})`;
    this.material = new T.ShaderMaterial({
      name: 'shimmer',
      glslVersion: T.GLSL3,
      depthTest: false,
      depthWrite: false,
      side: T.DoubleSide,
      transparent: true,
      blending: T.CustomBlending,
      blendEquation: T.AddEquation,
      blendSrc: T.OneFactor,
      blendDst: T.OneFactor,
      blendSrcAlpha: T.OneFactor,
      blendDstAlpha: T.OneFactor,
      uniforms: {
        uTime: G.uTime,
        uSunDir: G.uSunDir,
        uRip: G.uRip,
        uShimmerA: G.uShimmerA,
        uW: { value: WAVES },
        uSlope: { value: slope },
      },
      vertexShader: /* glsl */ `
precision highp float;
uniform float uTime, uSlope;
uniform vec3 uSunDir;
uniform vec4 uRip[8], uShimmerA, uW[12];
flat out int vS;
out vec2 vA;
const float H[4] = float[4](${HEIGHTS.map(n).join(', ')});
void main() {
  vec2 a = vec2(position.x, mix(-.08, 1.08, position.y)) * ${M}, g = vec2(0.);
  for (int i = 0; i < 12; i++) {
    vec4 o = uW[i];
    g += normalize(o.xy) * o.z * cos(dot(o.xy, a) - o.w * uTime + float(i) * 1.7);
  }
  g *= uSlope;
  for (int i = 0; i < 8; i++) {
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if (age < 0. || age > 5. || r.w <= 0.) continue;
    vec2 d = a - vec2(dot(r.xy, uShimmerA.xy), dot(r.xy, vec2(-uShimmerA.y, uShimmerA.x)));
    d -= ${M} * round(d / ${M});
    float l = length(d), x = l - age * .95;
    g += d / max(l, .12) * cos(x * 8.5) * exp(-x * x * 2.2) * exp(-age * .55) * smoothstep(0., .25, age) * r.w * .05
      / (1. + l * .35);
  }
  float e = max(uSunDir.y, .05), c = sqrt(1. - e * e);
  vec3 S = vec3(c, e, 0.), nn = normalize(vec3(g.x, 1., g.y)), r = 2. * dot(S, nn) * nn - S;
  vS = gl_InstanceID & 3;
  vec2 d = H[vS] * (r.xz / max(r.y, .02) - vec2(-c / e, 0.));
  d.x = ${n(LENGTH)} * tanh(d.x / ${n(LENGTH)});
  vA = a;
  gl_Position = vec4((a + d + vec2(float(gl_InstanceID / 4 - 1) * ${n(LENGTH)}, 0.)) / ${M} * 2. - 1., 0., 1.);
}
`,
      fragmentShader: /* glsl */ `
precision highp float;
flat in int vS;
in vec2 vA;
out vec4 o;
void main() {
  vec2 a = dFdx(vA), b = dFdy(vA);
  float i = min(abs(a.x * b.y - a.y * b.x) * ${n((SIDE * SIDE) / (LENGTH * WIDTH))}, 60.);
  o = vec4(vS == 0 ? i : 0., vS == 1 ? i : 0., vS == 2 ? i : 0., vS == 3 ? i : 0.);
}
`,
    });
    const o = new T.Mesh(g, this.material);
    o.frustumCulled = false;
    this.scene.add(o);
  }
  /** Every image, once the sun is in place. */
  update() {
    const { r, G, rt } = this,
      S = G.uSunDir.value as T.Vector3,
      l = Math.hypot(S.x, S.z);
    if (S.y < 0.03) return;
    if (l > 1e-3) {
      G.uShimmerA.value.x = S.x / l;
      G.uShimmerA.value.y = S.z / l;
    }
    const before = r.getClearColor(new T.Color()),
      alpha = r.getClearAlpha();
    r.setRenderTarget(rt);
    r.setClearColor(0, 0);
    r.clear(true, false, false);
    r.render(this.scene, this.cam);
    r.setClearColor(before, alpha);
  }
}
