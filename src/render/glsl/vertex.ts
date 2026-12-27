/**
 * three.js puts forty lines of its own before a shader, different for each kind of mesh: as many programs to compile.
 * The materials go without, and bring only what they use.
 */
const PRECISION = ['float', 'int']
  .concat(['', 'i', 'u'].flatMap((t) => ['2D', '3D', 'Cube', '2DArray'].map((d) => `${t}sampler${d}`)))
  .map((t) => `precision highp ${t};\n`)
  .join('');
export const VERTEX_HEAD = /* glsl */ `
#ifdef COPIES
#ifndef DRAW_LOOP
#extension GL_ANGLE_multi_draw : require
#endif
#endif
${PRECISION}
#define attribute in
#define varying out
uniform mat4 modelMatrix, modelViewMatrix, projectionMatrix, viewMatrix;
uniform vec3 cameraPosition;
attribute vec3 position, normal;
attribute vec2 uv;
#ifdef USE_INSTANCING
attribute mat4 instanceMatrix;
attribute vec3 instanceColor;
#endif
`;
export const FRAGMENT_HEAD = /* glsl */ `
${PRECISION}
#define varying in
#define texture2D texture
#define textureCube texture
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
`;

/**
 * Vertex program, shared by every material. wind: function float wind(vec3 p), strength of the wind where the plant
 * grows (1 when sheltered).
 */
export const vertexShader = (wind = 'return 1.;') => /* glsl */ `
precision highp float;
attribute vec3 color;
#ifdef SKIN
attribute vec4 skI, skW, mt;
uniform mat4 uBones[27];
mat4 bone() {
  return uBones[int(skI.x + .5)] * skW.x + uBones[int(skI.y + .5)] * skW.y + uBones[int(skI.z + .5)] * skW.z
    +uBones[int(skI.w + .5)] * skW.w;
}
#endif
varying vec3 vW, vN, vC;
varying vec2 vUv;
varying float vH;
#ifdef MOVER
varying vec3 vL; // place within the moving part, which does not change when it moves
#endif
uniform float uTime, uSway;
uniform float uTint; // 1: the vertices carry a colour
uniform vec2 uBend; // 1 or 0: scanned plant, whose top moves and foot holds; card or blade, uv.y is 1 at the tip
invariant gl_Position;
#ifdef COPIES
// thousands of copies in one call: their placements and tints, and which of them each piece shows
uniform highp sampler2D tCopies;
uniform highp usampler2D tPicks;
#ifdef DRAW_LOOP
uniform int uDraw;
#else
#define uDraw gl_DrawID
#endif
int pick(int i) {
  return int(texelFetch(tPicks, ivec2(i & 1023, i >> 10), 0).r);
}
#endif
float wind(vec3 p) {
  ${wind}
}
void main() {
  vec4 p = vec4(position, 1.);
  vec3 n = normal;
  vC = mix(vec3(1.), color, uTint);
  vH = 0.;
#ifdef MOVER
  vL = position;
#endif
#ifdef FLAME
  if (uTint > .5 && color.g < .5 && color.b < .001) {
    // a candle sways from its foot to its tip
    float h = uv.y * uv.y, i = color.r * 2.3 + position.x * 40.;
    p.x += h * (.0022 * sin(uTime * 7.1 + i) + .0014 * sin(uTime * 13.7 + i * 3.));
    p.z += h * (.0020 * sin(uTime * 6.3 + i * 1.7) + .0013 * sin(uTime * 17.1 + i));
    p.y += h * .0030 * sin(uTime * 9. + i * 5.);
  }
#endif
#ifdef COPIES
  int copy = pick(pick(uDraw) + gl_InstanceID);
  ivec2 at = ivec2((copy & 255) << 2, copy >> 8);
  vec4 r0 = texelFetch(tCopies, at, 0), r1 = texelFetch(tCopies, at + ivec2(1, 0), 0),
    r2 = texelFetch(tCopies, at + ivec2(2, 0), 0);
  mat4 place = transpose(mat4(r0, r1, r2, vec4(0., 0., 0., 1.)));
  vC *= texelFetch(tCopies, at + ivec2(3, 0), 0).rgb;
#endif
#ifdef USE_INSTANCING
  mat4 place = instanceMatrix;
  vC *= instanceColor;
#endif
#if defined(COPIES) || defined(USE_INSTANCING)
  p = place * p;
  mat3 im = mat3(place);
  n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
  vec3 o = place[3].xyz;
#ifndef MOVER
  vH = fract(sin(dot(o, vec3(12.98, 78.23, 37.7))) * 43758.5);
#endif
  if (uBend.x > .5) {
    float w = sin(uTime * 1.3 + o.x * .9 + o.z * .7) + .5 * sin(uTime * 3.1 + o.z * 2. + vH * 6.);
    p.xyz += vec3(.6, 0., 1.) * w * max(p.y - o.y, 0.) * uSway * .8;
  }
  if (uBend.y > .5) {
    float w = sin(uTime * 1.1 + o.x * .7 + o.z * .5) + .5 * sin(uTime * 2.7 + o.z * 2. + vH * 6.);
    p.xyz += vec3(.6, .2, 1.) * w * uv.y * uSway * wind(o);
  }
#endif
#ifdef SKIN
  mat4 bm = bone();
  p = bm * p;
  n = mat3(bm) * n;
  vC = mt.xyz;
#endif
  vW = p.xyz;
  vN = n;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}
`;

/**
 * Cell of the leaf atlas and cut-out threshold, identical in the depth pass and in the final pass. The silhouette
 * keeps its area in the distance.
 */
export const CUTOUT = /* glsl */ `
#ifdef CELLS
vec3 leafUv(vec2 u, vec3 c) {
  return c.x < -.5 ? vec3(u * .5, LEAVES)
    : vec3((vec2(mod(floor(c.x + .5), 8.), 7. - floor(floor(c.x + .5) / 8.)) + u) / 8., LEAVES);
}
#else
vec3 leafUv(vec2 u, vec3 c) {
  return vec3(u, floor(c.x + .5));
}
#endif
float leafCut(vec2 u) {
  vec2 d = fwidth(u) * 2048.;
  return .46 / (1. + .16 * max(0., log2(max(d.x, d.y) * .5)));
}
`;

/** Depth pass: draws nothing, only discards the holes of the foliage. */
export const DEPTH = /* glsl */ `
out highp vec4 oCol;
varying vec2 vUv;
varying vec3 vW;
uniform float uClipY, uRefl;
#ifdef ALPHA
uniform highp sampler2DArray uSetA;
varying vec3 vC;
${CUTOUT}
#endif
#ifdef HOLE
uniform vec3 uHoleA, uHoleB;
#endif
void main() {
#ifdef HOLE
  if (all(greaterThan(vW, uHoleA)) && all(lessThan(vW, uHoleB))) discard;
#endif
#ifdef ALPHA
  vec3 lu = leafUv(vUv, vC);
  if (texture(uSetA, lu, -.6).a < leafCut(lu.xy)) discard;
#endif
  oCol = vec4(1.);
}
`;

/** On-screen velocity of the character, so that temporal smoothing and blur follow the arms. */
export const VELOCITY_VERT = /* glsl */ `
precision highp float;
attribute vec4 skI, skW;
uniform mat4 uBones[27], uBones0[27];
uniform mat4 uVP, uVP0;
varying vec4 vA, vB;
invariant gl_Position;
void main() {
  ivec4 i = ivec4(skI + .5);
  vec4 p = vec4(position, 1.);
  vec4 a = (uBones[i.x] * skW.x + uBones[i.y] * skW.y + uBones[i.z] * skW.z + uBones[i.w] * skW.w) * p,
    b = (uBones0[i.x] * skW.x + uBones0[i.y] * skW.y + uBones0[i.z] * skW.z + uBones0[i.w] * skW.w) * p;
  vA = uVP * a;
  vB = uVP0 * b;
  gl_Position = projectionMatrix * viewMatrix * a;
}
`;
/** The same for a rigid part: uNow places it now, uBefore placed it in the previous image. */
export const SOLID_VELOCITY_VERT = /* glsl */ `
precision highp float;
uniform mat4 uNow, uBefore, uVP, uVP0;
varying vec4 vA, vB;
invariant gl_Position;
void main() {
  vec4 p = vec4(position, 1.), a = uNow * p;
  vA = uVP * a;
  vB = uVP0 * (uBefore * p);
  gl_Position = projectionMatrix * viewMatrix * a;
}
`;
export const VELOCITY = /* glsl */ `
precision highp float;
uniform sampler2D tDep;
varying vec4 vA, vB;
void main() {
  if (gl_FragCoord.z > texelFetch(tDep, ivec2(gl_FragCoord.xy), 0).r + 3e-6) discard;
  gl_FragColor = vec4((vA.xy / vA.w - vB.xy / vB.w) * .5, 1., 1.);
}
`;

/** Sky dome. */
export const SKY_VERT = /* glsl */ `
varying vec3 vW;
void main() {
  vW = position;
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.);
  gl_Position = p.xyww;
}
`;
