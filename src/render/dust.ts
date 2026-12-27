import * as T from 'three';
import type { Uniforms } from '../level';
import { rng } from '../geometry/random';
import { FADE } from './fade';

const VERTEX = /* glsl */ `
varying vec3 vL;
varying float vA;
void main() {
  vec3 b = vec3(13., 6., 13.);
  vec3 s = position * b + vec3(uTime * .05 + sin(uTime * .31 + position.y * 40.) * .12,
    -uTime * .022 + sin(uTime * .23 + position.x * 50.) * .1, uTime * .03);
  vec3 p = cameraPosition + mod(s - cameraPosition, b) - b * .5;
  vec4 v = viewMatrix * vec4(p, 1.);
  float d = -v.z;
  vL = uSunCol * sunFilter(p, .02) * sunVis1(p) * .055
    * (.3 + pow(max(dot(normalize(p - cameraPosition), uSunDir), 0.), 3.) * 2.2);
  if (uTorchCol.r > 0.) {
    vec3 l = uTorchPos - p;
    float d2 = dot(l, l);
    l *= inversesqrt(d2);
    vL += uTorchCol * torchCone(dot(-l, uTorchDir), l) / (d2 + .5) * .05;
  }
  vL += giRaw(p, vec3(0., 1., 0.), 1.) * .03;
  gl_Position = projectionMatrix * v;
  float sz = uRes.y * (.0011 + .0019 * fract(position.x * 91.)) / max(d, .25);
  gl_PointSize = clamp(sz, 1., 9.);
  vA = clamp(sz, 0., 1.) * smoothstep(.2, .6, d) * (zone(p) == 0 ? .25 : 1.);
  if (d < .05) gl_Position = vec4(9., 9., 9., 1.);
}
`;
const POINT = /* glsl */ `
precision highp float;
layout(location = 0) out highp vec4 oCol;
in vec3 vL;
in float vA;
uniform float uRefl;
void main() {
  if (uRefl > .5) discard;
  float a = smoothstep(.5, .1, length(gl_PointCoord - .5)) * vA;
  oCol = vec4(vL * a, 0.);
}
`;
/** Dust motes floating around the player, visible in the sun and in the flashlight. */
export function dust(uniforms: Uniforms, common: string, n = 2600) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(Float32Array.from({ length: n * 3 }, rng(7)), 3));
  const o = new T.Points(
    g,
    new T.ShaderMaterial({
      ...FADE,
      name: 'dust',
      defines: { LIGHT_SHADOW: 1 },
      uniforms,
      vertexShader: common + VERTEX,
      fragmentShader: POINT,
    }),
  );
  o.frustumCulled = false;
  o.renderOrder = 12;
  return o;
}
