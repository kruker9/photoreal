import * as T from 'three';
import type { Uniforms, V3 } from '../level';
import type { Stage } from './stage';
import { blit, FSV } from './textures';

/** Default `softness` of a lamp. */
export const SOFTNESS = 0.045;

/** Seen from a point, every direction laid flat on a square: an octahedron, unfolded. */
const UNFOLD = /* glsl */ `
vec2 octUv(vec3 d) {
  d /= abs(d.x) + abs(d.y) + abs(d.z);
  vec2 o = d.y >= 0. ? d.xz : (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.);
  return o * .5 + .5;
}
vec3 octDir(vec2 u) {
  u = u * 2. - 1.;
  vec3 d = vec3(u.x, 1. - abs(u.x) - abs(u.y), u.y);
  if (d.y < 0.) d.xz = (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.);
  return normalize(d);
}
`;
/**
 * Shadows of the point lights. The right half of the flashlight map keeps, around each light, the distance to the first
 * obstacle divided by the range: two large squares, then six small ones.
 */
export const LAMPS = /* glsl */ `
${UNFOLD}
vec4 lampSquare(int i) {
  return i < 2 ? vec4(.5 + .25 * float(i), .5, .25, .5)
    : vec4(.5 + .125 * float((i - 2) & 3), .25 * float((i - 2) >> 2), .125, .25);
}
// distance to the first obstacle in direction d. e: exact direction of the texel read
float lampHit(int i, vec3 d, out vec3 e) {
  vec4 q = lampSquare(i);
  float n = float(textureSize(uTorchSh, 0).y) * q.w;
  vec2 u = (min(floor(octUv(d) * n), n - 1.) + .5) / n;
  e = octDir(u);
  return textureLod(uTorchSh, u * q.zw + q.xy, 0.).r * uPtP[i].w;
}
// share of light i that reaches a surface. l: towards the light, dl: its distance, n: normal of the surface.
// the surface is a plane: the distance where each ray meets it is known, so it never shades itself, even in raking light
float lampVis(int i, vec3 l, float dl, vec3 n, vec2 px) {
  if (uPtP[i].w < 0.) return 1.;
  vec3 d = -l, t = normalize(abs(d.y) < .9 ? cross(d, vec3(0., 1., 0.)) : cross(d, vec3(1., 0., 0.))), u = cross(d, t), e;
  float h = dot(n, d) * dl, a = ign(px + 53.) * 6.2831853, b = 0., c = 0.;
#define PLANE min(dl, h * dot(n, e) > 1e-6 ? h / dot(n, e) : dl) * .992 - .01
  for (int k = 0; k < 4; k++) {
    float f = a + float(k) * 2.399963, r = sqrt((float(k) + .5) / 4.) * .035;
    float s = lampHit(i, d + (t * cos(f) + u * sin(f)) * r, e);
    if (s < PLANE) {
      b += s;
      c += 1.;
    }
  }
  if (c < .5) return 1.;
  b /= c;
  // a flame or a bulb about 1 cm in radius: sharp at contact, softer with distance
  float w = clamp(.011 * (dl - b) / max(dl * b, .01), i < 2 ? .0025 : .005, .05), v = 0.;
  for (int k = 0; k < 8; k++) {
    float f = a + 1.1 + float(k) * 2.399963, r = sqrt((float(k) + .5) / 8.) * w;
    float s = lampHit(i, d + (t * cos(f) + u * sin(f)) * r, e);
    v += step(PLANE, s);
  }
#undef PLANE
  return v / 8.;
}
// one reading, for the indirect light and the glints
float lampVis1(int i, vec3 l, float dl) {
  vec3 e;
  return uPtP[i].w < 0. ? 1. : step(dl * .985 - .04, lampHit(i, -l, e));
}
`;

/** Turns six views around the light into one unfolded square of distances. */
const RESOLVE = /* glsl */ `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D tFaces;
uniform mat4 uFaces[6];
uniform vec4 uP; // near, far, side of a face in texels
uniform float uPosts; // direction of the posts of a lantern, in radians; below -8: none
uniform vec4 uWindow; // closed hearth: direction of its window, its distance (0: none)
uniform vec4 uBars; // half width and half height of the window, place of its two uprights, half thickness of the bars
${UNFOLD}
float at(ivec2 o, ivec2 c) {
  return texelFetch(tFaces, o + clamp(c, ivec2(0), ivec2(int(uP.z) - 1)), 0).r;
}
void main() {
  vec3 d = octDir(vUv), a = abs(d);
  int f = a.x >= a.y && a.x >= a.z ? (d.x > 0. ? 0 : 1) : a.y >= a.z ? (d.y > 0. ? 2 : 3) : (d.z > 0. ? 4 : 5);
  vec4 q = uFaces[f] * vec4(d, 1.);
  vec2 s = (q.xy / q.w * .5 + .5) * uP.z - .5, w = fract(s);
  ivec2 o = ivec2(f % 3, f / 3) * int(uP.z), c = ivec2(floor(s));
  // depth is linear across a plane on screen: blending four texels gives its exact distance
  float z = mix(mix(at(o, c), at(o, c + ivec2(1, 0)), w.x), mix(at(o, c + ivec2(0, 1)), at(o, c + 1), w.x), w.y);
  float t = uP.x * uP.y / (uP.y - z * (uP.y - uP.x)) / max(a.x, max(a.y, a.z));
  float reach = z >= 1. ? 1. : min(t / uP.y, 1.);
  if (uPosts > -8.) {
    // the hat, the base and the two posts of the lantern
    float h = length(d.xz), side = abs(sin(atan(d.z, d.x) - uPosts)) * h;
    if (d.y > .7 || d.y < -.6 || side < .075) reach = min(reach, .05 / uP.y);
  }
  if (uWindow.w > 0.) {
    float c = dot(uWindow.xyz, d), k = uWindow.w / max(c, .05);
    vec3 p = d * k - uWindow.xyz * uWindow.w;
    float u = abs(dot(p, cross(vec3(0., 1., 0.), uWindow.xyz)));
    if (c < .05 || u > uBars.x || abs(p.y) > uBars.y || abs(u - uBars.z) < uBars.w || abs(p.y) < uBars.w)
      reach = min(reach, uWindow.w / uP.y);
  }
  gl_FragDepth = reach;
  gl_FragColor = vec4(0.);
}
`;
const AXES = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
].map((a) => new T.Vector3(...a));

/** What surrounds a point light and shapes its light, too small or too close to be read from the scene. */
export interface LampBody {
  /** Nothing blocks the light nearer than this, in metres: the body of the lantern, the glass. 0.03 by default. */
  clearance?: number;
  /**
   * How gentle the light is right against the lamp, in square metres: 0.045 by default, for a bare flame. 0.16 for a
   * lantern, 0.75 for one that hangs a hand from its post, which would burn otherwise. Two metres away nothing changes.
   */
  softness?: number;
  /** Storm lantern: direction of its two posts, in radians. Its hat and its base cast their shadow too. */
  posts?: number;
  /**
   * Paper or frosted glass around the flame: no sharp glint on the water, and what gives off its own light (`s.glow` in
   * a recipe) is not lit by it a second time.
   */
  veiled?: boolean;
  /** How far the light may move before its shadows are drawn again, 0.02 m by default. More for a lantern adrift. */
  slack?: number;
  /** Closed stove: its light only leaves through a window with glazing bars. */
  window?: {
    /** Horizontal unit vector. */
    facing: V3;
    /** From the flame to the glass, in metres. */
    distance: number;
    /** Half width and half height. */
    size: readonly [number, number];
    /** Place of the two uprights, from the centre, and half thickness of the bars. One bar crosses at mid-height. */
    bars?: readonly [number, number];
  };
}

/** What the shadows of a light were rendered for. */
interface Lamp {
  at: T.Vector3;
  range: number;
  body: string;
}

/** Shadows of the point lights: rendered when a light moves or when something moves around it, then free. */
export class Lamps {
  /** Body of each light. */
  private bodies: LampBody[] = Array(8).fill({});
  private keys: string[] = Array(8).fill('{}');
  private done: (Lamp | null)[] = Array(8).fill(null);
  private faces: T.WebGLRenderTarget;
  private cam = new T.PerspectiveCamera(90, 1, 0.03, 10);
  readonly resolve: T.ShaderMaterial;
  constructor(
    private r: T.WebGLRenderer,
    /** Flashlight map: the shadows go to its right half. */
    private map: T.WebGLRenderTarget,
    private G: Uniforms,
    private side: number,
  ) {
    const w = side * 3,
      h = side * 2;
    this.faces = new T.WebGLRenderTarget(w, h, {
      format: T.RedFormat,
      type: T.UnsignedByteType,
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
    });
    this.faces.depthTexture = new T.DepthTexture(w, h, T.FloatType);
    this.resolve = new T.ShaderMaterial({
      name: 'lamp shadows',
      vertexShader: FSV,
      fragmentShader: RESOLVE,
      uniforms: {
        tFaces: { value: this.faces.depthTexture },
        uFaces: { value: AXES.map(() => new T.Matrix4()) },
        uP: { value: new T.Vector4() },
        uPosts: { value: -9 },
        uWindow: { value: new T.Vector4() },
        uBars: { value: new T.Vector4() },
      },
      depthFunc: T.AlwaysDepth,
      colorWrite: false,
    });
  }
  /** Distance under which nothing blocks each light, in metres. */
  get gaps() {
    return this.bodies.map(({ clearance = 0.03, window: w }) => (w ? w.distance + 0.05 : clearance));
  }
  shape(i: number, body: LampBody) {
    if (this.bodies[i] === body) return;
    const { uVeiled } = this.G;
    uVeiled.value = body.veiled ? uVeiled.value | (1 << i) : uVeiled.value & ~(1 << i);
    this.bodies[i] = body;
    this.keys[i] = JSON.stringify(body);
    this.G.uPtS.value[i] = body.softness ?? SOFTNESS;
  }
  /** Something moved here: the lights within range will be redone. No place: all of them. */
  invalidate(place?: T.Vector3) {
    this.done = this.done.map((l) => (l && place && l.at.distanceTo(place) > l.range + 2 ? l : null));
  }
  /** Redoes the shadows of one light, or of every light that needs it. */
  update(stage: Stage, all = false) {
    const P = this.G.uPtP.value as T.Vector4[],
      C = this.G.uPtC.value as T.Vector3[];
    for (let i = 0; i < 8; i++) {
      const { x, y, z, w: range } = P[i],
        l = this.done[i],
        body = this.keys[i];
      if (C[i].x <= 0 || range <= 0) continue;
      const at = new T.Vector3(x, y, z);
      // a flame flickers by a few millimetres: its shadows follow without being redone
      if (l && l.range === range && l.body === body && l.at.distanceTo(at) < (this.bodies[i].slack ?? 0.02)) continue;
      this.render(stage, i, (this.done[i] = { at, range, body }));
      if (!all) return;
    }
  }
  private render(stage: Stage, i: number, { at, range }: Lamp) {
    const { clearance = 0.03, posts = -9, window: w } = this.bodies[i],
      { r, cam, faces, map, resolve, G } = this,
      side = i < 2 ? this.side : this.side / 2,
      region = (t: T.WebGLRenderTarget, x: number, y: number, w: number, h: number) => {
        t.scissorTest = true;
        t.viewport.set(x, y, w, h);
        t.scissor.set(x, y, w, h);
        r.setRenderTarget(t);
      };
    cam.near = clearance;
    cam.far = range;
    cam.updateProjectionMatrix();
    G.uRefl.value = 0;
    stage.depth(true);
    stage.show((d) => d.shadow && !!d.d && !d.far, false, false);
    AXES.forEach((d, k) => {
      cam.position.copy(at);
      cam.up.set(0, d.y ? 0 : 1, d.y ? 1 : 0);
      cam.lookAt(d.clone().add(at));
      cam.updateMatrixWorld(true);
      // directions only: the place of the light is removed
      resolve.uniforms.uFaces.value[k]
        .copy(cam.matrixWorldInverse)
        .setPosition(0, 0, 0)
        .premultiply(cam.projectionMatrix);
      region(faces, (k % 3) * side, Math.floor(k / 3) * side, side, side);
      r.clear();
      r.render(stage.scene, cam);
    });
    stage.depth(false);
    const { uP, uPosts, uWindow, uBars } = resolve.uniforms;
    uP.value.set(clearance, range, side, 0);
    uPosts.value = posts;
    uWindow.value.set(...(w?.facing ?? [0, 0, 0]), w?.distance ?? 0);
    uBars.value.set(...(w?.size ?? [0, 0]), ...(w?.bars ?? [9, 0]));
    const u = map.width / 8,
      { viewport: v, scissor: s } = map,
      before = [v.clone(), s.clone()];
    if (i < 2) region(map, (4 + 2 * i) * u, map.height / 2, 2 * u, map.height / 2);
    else region(map, (4 + ((i - 2) & 3)) * u, ((i - 2) >> 2) * (map.height / 4), u, map.height / 4);
    blit(r, resolve, map);
    v.copy(before[0]);
    s.copy(before[1]);
  }
}
