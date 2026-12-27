import * as T from 'three';
import { MeshBVH, SAH } from 'three-mesh-bvh';
import { blit } from './textures';
import { split } from '../geometry/split';
import type { Tris } from '../geometry/triangles';
/**
 * Real-time indirect light. A grid of probes casts rays into the world (on the GPU) and remembers what each ray hits.
 * Every frame, some of the probes relight their hit points with the current lights (sun, moon, sky, fires,
 * flashlight) and with the indirect light of the previous frame, which gives the following bounces. Nothing is
 * precomputed: only the rays are cast again, and only when the world changes. A few more follow the sun: see aim().
 */
export type Grid = { min: readonly number[]; cell: number; n: readonly [number, number, number] };
export type Box = { min: number[]; max: number[]; col?: number[] };
const MAXB = 12,
  PART = 4,
  SETTLED = 32, // at rest: a quarter of a slice at a time, then nothing once the light has settled
  AIMED = 16, // rays each probe sends to the patches of sun, retraced at every relight
  AIMED_REST = 48, // the same at rest
  CELLS = 256, // side of the map of these patches
  BATCH = 10; // slices relit in one go
/** Draws at random; directions and colours on 32 bits. */
export const PACKING = /* glsl */ `
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
vec2 octE(vec3 n) {
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  return n.z >= 0. ? n.xy : (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.);
}
vec3 octD(vec2 e) {
  vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y));
  float t = max(-n.z, 0.);
  n.x += n.x >= 0. ? -t : t;
  n.y += n.y >= 0. ? -t : t;
  return normalize(n);
}
// a colour on 32 bits, brightness shared by the three channels; a direction on 32 more
uint packLight(vec3 c) {
  int e = clamp(int(floor(log2(max(c.r, max(c.g, c.b))))) + 1, -20, 11);
  uvec3 q = uvec3(min(floor(c * exp2(float(9 - e)) + .5), 511.));
  return q.r | q.g << 9 | q.b << 18 | uint(e + 20) << 27;
}
vec3 unpackLight(uint v) {
  return vec3(v & 511u, v >> 9 & 511u, v >> 18 & 511u) * exp2(float(int(v >> 27) - 29));
}
`;
const GRID = /* glsl */ `
uniform ivec3 uN;
uniform int uRays;
uniform int uSeeds[96];
uniform vec3 uMin;
uniform float uCell;
${PACKING}
// random draw of a probe: random starting point, then a sequence that fills the gaps from one pass to the next
vec2 rnd2(ivec3 p) {
  uint h = pcg(uint(p.x) + pcg(uint(p.y) + pcg(uint(p.z)))), g = pcg(h), k = uint(uSeeds[p.z]);
  return vec2((h + k * 3242174889u) >> 16u, (g + k * 2447445414u) >> 16u) / 65536.;
}
vec3 rayDir(int q, vec2 j) {
  if (q >= uRays) {
    int a = q - uRays;
    vec3 d = vec3(0.);
    d[a >> 1] = (a & 1) == 0 ? 1. : -1.;
    return d;
  }
  float n = float(uRays), z = clamp(1. - 2. * (float(q) + .5) / n + (j.y - .5) * 2. / n, -1., 1.),
    f = 6.2831853 * fract(float(q) * .61803398875 + j.x);
  return vec3(sqrt(max(0., 1. - z * z)) * vec2(cos(f), sin(f)), z).xzy;
}
#define FAR 120.
uint packWay(vec3 d) {
  uvec2 e = uvec2(round((octE(d) * .5 + .5) * 65535.));
  return e.x | e.y << 16;
}
vec3 unpackWay(uint v) {
  return octD(vec2(v & 0xffffu, v >> 16) / 65535. * 2. - 1.);
}
`;
/**
 * Patches of sun: a beam through a window lights a whole room from one square metre, which a ray sent at random almost
 * never meets. The sun map tells where they are: part of the rays go straight to them. map: name of the sun map.
 */
const aim = (map: string) => /* glsl */ `
uniform sampler2D uPatches; // how much sun enters by each cell of the sun map, and its averages
uniform mat4 uFromSun; // from the sun map to the world
uniform int uAims, uAimSeed;
// one point per cell, elsewhere at each pass
vec3 patchPoint(ivec2 c) {
  uint h = pcg(uint(c.x) + pcg(uint(c.y) + uint(uAimSeed) * 7919u));
  vec2 S = vec2(textureSize(${map}, 0));
  ivec2 t = ivec2((vec2(c) + vec2(h & 0xffffu, h >> 16) / 65536.) / ${CELLS}. * S);
  vec4 q = uFromSun * vec4(vec3((vec2(t) + .5) / S, texelFetch(${map}, t, 0).r) * 2. - 1., 1.);
  return q.xyz / q.w;
}
// target of ray k of a probe: the more sun a cell lets in, the more often it is chosen
vec3 aimAt(ivec3 p, int k) {
  uint h = pcg(uint(p.x) + pcg(uint(p.y) + pcg(uint(p.z) + 977u)));
  float u = (float(k) + float((h + uint(uSeeds[p.z]) * 2654435769u) >> 8u) / 16777216.) / float(uAims);
  ivec2 c = ivec2(0);
  for (int l = ${Math.log2(CELLS) - 1}; l >= 0; l--) {
    c *= 2;
    vec4 w = vec4(texelFetch(uPatches, c, l).r, texelFetch(uPatches, c + ivec2(1, 0), l).r,
      texelFetch(uPatches, c + ivec2(0, 1), l).r, texelFetch(uPatches, c + ivec2(1, 1), l).r);
    u *= w.x + w.y + w.z + w.w;
    int i = 0;
    while (i < 3 && (u >= w[i] || w[i] <= 0.)) u -= w[i++];
    u = clamp(u / max(w[i], 1e-9), 0., .9999999);
    c += ivec2(i & 1, i >> 1);
  }
  return patchPoint(c);
}
`;
const PRE = `precision highp float;precision highp int;precision highp sampler2D;precision highp usampler2D;precision highp sampler3D;\n`;
/**
 * Triangle tree laid out for the GPU: each node carries the boxes of its two children, the triangles are in tree
 * order.
 */
function gpuBvh(bvh: MeshBVH, geo: T.BufferGeometry, tris: Tris) {
  const root = (bvh as any)._roots[0] as ArrayBuffer,
    u16 = new Uint16Array(root),
    u32 = new Uint32Array(root),
    M = 8,
    num = new Map<number, number>(),
    order: number[] = [];
  let depth = 0; // library node: 6 floats, then [offset or right child, axis or count]
  const leaf = (i: number) => u16[i * M * 2 + 15] === 0xffff,
    right = (i: number) => i + u32[i * M + 6];
  const pendingNodes: [number, number][] = [[0, 1]];
  while (pendingNodes.length) {
    const [i, p] = pendingNodes.pop()!;
    depth = Math.max(depth, p);
    if (leaf(i)) continue;
    num.set(i, order.length);
    order.push(i);
    pendingNodes.push([right(i), p + 1], [i + 1, p + 1]);
  }
  const w = 2048,
    h = Math.ceil(order.length / 512),
    d = new Uint32Array(w * h * 4),
    ref = (i: number) => (leaf(i) ? (0x80000000 | (u16[i * M * 2 + 14] << 24) | u32[i * M + 6]) >>> 0 : num.get(i)!);
  if (leaf(0)) throw new Error('empty world');
  order.forEach((i, k) => {
    const o = k * 16;
    [i + 1, right(i)].forEach((c, s) => {
      for (let a = 0; a < 3; a++) {
        d[o + s * 8 + a] = u32[c * M + a];
        d[o + s * 8 + 4 + a] = u32[c * M + 3 + a];
      }
      d[o + s * 4 + 3] = ref(c);
    });
  });
  const no = new T.DataTexture(d, w, h, T.RGBAIntegerFormat, T.UnsignedIntType);
  no.internalFormat = 'RGBA32UI';
  no.needsUpdate = true;
  const ix = geo.index!.array,
    H = Math.ceil(tris.n / 682),
    v = new Float32Array(2046 * H * 4),
    cw = 2048,
    ch = Math.ceil(tris.n / cw),
    cd = new Uint8Array(cw * ch * 4);
  for (let k = 0; k < tris.n; k++) {
    const s = ix[k * 3] / 3,
      a = s * 9,
      o = (Math.floor(k / 682) * 2046 + (k % 682) * 3) * 4,
      P = tris.pos;
    for (let c = 0; c < 3; c++) {
      v[o + c] = P[a + c];
      v[o + 4 + c] = P[a + 3 + c] - P[a + c];
      v[o + 8 + c] = P[a + 6 + c] - P[a + c];
    }
    v[o + 3] = tris.col[s * 4 + 3] / 255;
    for (let c = 0; c < 4; c++) cd[k * 4 + c] = tris.col[s * 4 + c];
  }
  const tri = new T.DataTexture(v, 2046, H, T.RGBAFormat, T.FloatType);
  tri.needsUpdate = true;
  const col = new T.DataTexture(cd, cw, ch);
  col.needsUpdate = true;
  return { no, tri, col, depth };
}
export class RTGI {
  readonly rt3: T.WebGL3DRenderTarget;
  private hits: T.WebGLRenderTarget;
  private small: T.WebGLRenderTarget;
  private first = { value: 0 };
  private slices = { value: new Int32Array(BATCH) };
  private kind = { value: 0 };
  private atlas: T.WebGLRenderTarget;
  private state: T.WebGLRenderTarget;
  private donor: T.WebGLRenderTarget;
  private mTrace!: T.ShaderMaterial;
  private base: Record<string, T.IUniform>;
  private mState: T.ShaderMaterial;
  private mDonor: T.ShaderMaterial;
  private mShade: T.ShaderMaterial;
  private mSum: T.ShaderMaterial;
  private mOut: T.ShaderMaterial;
  private row = 0;
  private traced = 0;
  private order: number[] = [];
  private W: number;
  readonly rows: number;
  /** Slices published since someone last looked. */
  readonly changed = new Set<number>();
  readonly seed = { value: 0 };
  readonly seeds = { value: new Int32Array(96) };
  /** Version of the map of the patches, the one each slice aimed at, and the sun it was drawn for. */
  private sight = 0;
  private sighted: Int32Array;
  private sighting = new T.Vector3();
  private quiet = 0;
  private zq = 0;
  private part = 0;
  calm = 0;
  readonly tune = { value: new T.Vector4(0.28, 1, 1, 1) };
  readonly outside = { value: 0.55 };
  private sunBit = { value: 0 };
  private aims: T.WebGLRenderTarget;
  private shades: T.WebGLRenderTarget;
  private patches: T.WebGLRenderTarget;
  private entering: T.WebGLRenderTarget;
  private mPatches: T.ShaderMaterial;
  private mEdges: T.ShaderMaterial;
  private aim: Record<string, T.IUniform>;
  private settled: boolean;
  mixMin = 0.012;
  readonly ker = { value: new T.Vector3(2, 1, 0.5) };
  cut: Box[] = [];
  add: Box[] = [];
  constructor(
    private r: T.WebGLRenderer,
    private g: Grid,
    private G: Record<string, T.IUniform>,
    readonly rays: number,
    /** Shared GLSL library, then what the rays see of the level. */
    common: string,
    rayGlsl: string,
  ) {
    const [nx, ny, nz] = g.n;
    this.order = Array.from({ length: nz }, (_, z) => z);
    this.sighted = new Int32Array(nz);
    this.W = nx * ny;
    this.rows = rays + 6;
    this.settled =
      !!r.getContext().getExtension('EXT_float_blend') && !!r.getContext().getExtension('EXT_color_buffer_float');
    const near = {
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
      depthBuffer: false,
      generateMipmaps: false,
    } as const;
    this.hits = new T.WebGLRenderTarget(this.W, nz * this.rows, {
      ...near,
      format: T.RGIntegerFormat,
      type: T.UnsignedIntType,
      internalFormat: 'RG32UI',
    } as any);
    const list = (h: number) =>
      new T.WebGLRenderTarget(this.W, h, {
        ...near,
        format: T.RGIntegerFormat,
        type: T.UnsignedIntType,
        internalFormat: 'RG32UI',
      } as any);
    this.aims = list(nz * AIMED);
    this.shades = list(Math.max(Math.min(BATCH, nz) * (rays + AIMED), rays + AIMED_REST));
    const map = { ...near, format: T.RedFormat, type: T.HalfFloatType };
    this.entering = new T.WebGLRenderTarget(CELLS, CELLS, map);
    this.patches = new T.WebGLRenderTarget(CELLS, CELLS, {
      ...map,
      minFilter: T.NearestMipmapNearestFilter,
      generateMipmaps: true,
    });
    this.aim = {
      uPatches: { value: this.patches.texture },
      uFromSun: { value: new T.Matrix4() },
      uAims: { value: AIMED },
      uAimSeed: { value: 0 },
    };
    this.small = list(rays + AIMED_REST); // at rest, a single slice is enough: writing into the large one cost 1 ms per frame
    this.atlas = new T.WebGLRenderTarget(this.W, nz, {
      ...near,
      count: 3,
      type: this.settled ? T.FloatType : T.HalfFloatType,
    });
    this.state = new T.WebGLRenderTarget(this.W, nz, { ...near });
    this.donor = new T.WebGLRenderTarget(this.W, nz, { ...near });
    this.rt3 = new T.WebGL3DRenderTarget(nx, ny, nz, {
      count: 4,
      type: T.HalfFloatType,
      format: T.RGBAFormat,
      depthBuffer: false,
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      generateMipmaps: false,
    } as any);
    for (let i = 1; i < 3; i++) {
      const t = new T.Data3DTexture(null, nx, ny, nz);
      t.format = T.RGBAFormat;
      t.generateMipmaps = false;
      (t as any).isRenderTargetTexture = true;
      (t as any).renderTarget = this.rt3;
      this.rt3.textures[i] = t;
    } // three only creates the first one as 3D
    {
      const t = new T.Data3DTexture(null, nx, ny, nz);
      t.format = T.RGBAIntegerFormat;
      t.type = T.UnsignedIntType;
      t.internalFormat = 'RGBA32UI';
      t.minFilter = t.magFilter = T.NearestFilter;
      t.generateMipmaps = false;
      (t as any).isRenderTargetTexture = true;
      (t as any).renderTarget = this.rt3;
      this.rt3.textures[3] = t;
    } // compact version, read by the surfaces
    for (const t of this.rt3.textures.slice(0, 3)) {
      t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
      (t as T.Data3DTexture).wrapR = T.ClampToEdgeWrapping;
      t.minFilter = t.magFilter = T.LinearFilter;
      t.type = T.HalfFloatType;
    }
    this.base = {
      uN: { value: new T.Vector3(nx, ny, nz) },
      uRays: { value: rays },
      uSeeds: this.seeds,
      uMin: { value: new T.Vector3(...(g.min as [number, number, number])) },
      uCell: { value: g.cell },
    };
    const mk = this.pass.bind(this);
    // probe trapped inside matter (it sees too many wall backs), and visible neighbours
    this.mState = mk(
      PRE +
        GRID +
        /* glsl */ `
uniform usampler2D uHits;
layout(location = 0) out vec4 o;
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  int R = uRays + 6, b = 0;
  for (int q = 0; q < uRays; q++) {
    uvec2 h = texelFetch(uHits, ivec2(f.x, f.y * R + q), 0).xy;
    if ((h.x & 0xffffu) != 65535u && (h.y >> 24 & 3u) == 2u) b++;
  }
  int m = 0;
  for (int a = 0; a < 6; a++) {
    uint d = texelFetch(uHits, ivec2(f.x, f.y * R + uRays + a), 0).x & 0xffffu;
    if (d == 65535u || float(d) / 65535. * FAR > uCell * 1.05) m |= 1 << a;
  }
  o = vec4(float(b) > float(uRays) * .12 ? 1. : 0., float(m) / 255., 0., 1.);
}
`,
      { uHits: { value: this.hits.texture } },
    );
    this.mDonor = mk(
      PRE +
        GRID +
        /* glsl */ `
uniform sampler2D uState;
layout(location = 0) out vec4 o;
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  ivec3 p = ivec3(f.x % uN.x, f.x / uN.x, f.y);
  float bd = 1e9;
  ivec3 b = ivec3(0);
  if (texelFetch(uState, f, 0).r > .5) {
    for (int z = -5; z <= 5; z++) for (int y = -5; y <= 5; y++) for (int x = -5; x <= 5; x++) {
      ivec3 c = p + ivec3(x, y, z);
      if (any(lessThan(c, ivec3(0))) || any(greaterThanEqual(c, uN))) continue;
      float d = float(x * x + y * y + z * z);
      if (d < bd && texelFetch(uState, ivec2(c.x + uN.x * c.y, c.z), 0).r < .5) {
        bd = d;
        b = ivec3(x, y, z);
      }
    }
  }
  o = vec4(vec3(b + 8) / 255., 1.);
}
`,
      { uState: { value: this.state.texture } },
    );
    this.mShade = mk(
      common +
        'precision highp int;precision highp usampler2D;\n' +
        GRID +
        aim('uShadow') +
        /* glsl */ `
uniform usampler2D uHits, uAimHits;
uniform vec4 uT;
uniform int uSunBit, uSlices[${BATCH}];
uniform float uT2;
layout(location = 0) out highp uvec2 o;
${rayGlsl}
// Light sent back by what one ray meets. One pixel per ray: a loop over the rays of a probe left the graphics card
// waiting, with a few hundred probes for thousands of cores.
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  int R = uRays + uAims, q = f.y % R, k = q - uRays;
  ivec3 p = ivec3(f.x % uN.x, f.x / uN.x, uSlices[f.y / R]);
  o = uvec2(0u);
  // area of the patches of sun, seen from the sun
  float area = texelFetch(uPatches, ivec2(0), ${Math.log2(CELLS)}).r * uShadowInfo.x * uShadowInfo.x;
  int aims = area > 0. ? uAims : 0;
  if (k >= aims) return;
  uvec2 h = uSunBit == 1 ? texelFetch(uHits, ivec2(f.x, q), 0).xy
    : k < 0 ? texelFetch(uHits, ivec2(f.x, p.z * (uRays + 6) + q), 0).xy
    : texelFetch(uAimHits, ivec2(f.x, p.z * uAims + k), 0).xy;
  uint hd = h.x & 0xffffu;
  if (k >= 0 && hd == 65535u) return;
  vec3 O = uMin + vec3(p) * uCell, d = k < 0 ? rayDir(q, rnd2(p)) : normalize(aimAt(p, k) - O), L;
  float foot = 1.9 * uT.y / sqrt(float(uRays)), chance = 0.; // that an aimed ray goes this way, against a random one
  float tq = hd == 65535u ? 1e4 : float(hd) / 65535. * FAR;
  if (rayStop(O, d, tq, L)) {
    if (k >= 0) return;
  } else if (hd == 65535u) L = skyRay(d);
  else {
    vec3 n = octD(vec2(h.x >> 16 & 255u, h.x >> 24) / 255. * 2. - 1.),
      al = vec3(h.y & 255u, h.y >> 8 & 255u, h.y >> 16 & 255u) / 255.;
    bool leaf = (h.y >> 24 & 1u) == 1u;
    vec3 P = O + d * (float(hd) / 65535. * FAR), Q = P + n * .03;
    float cs = dot(n, uSunDir);
    if (aims > 0 && (leaf || cs > 0.)) {
      vec2 u = (uShadowM * vec4(P, 1.)).xy * .5 + .5;
      float w = texelFetch(uPatches, ivec2(clamp(u, 0., .9999) * ${CELLS}.), 0).r;
      if (k < 0) w *= sunVis1(Q + uSunDir * .03);
      chance = w * 4. * PI * abs(cs) * tq * tq / (area * max(abs(dot(n, d)), .02));
    }
    if (k >= 0 && chance <= 0.) return;
    cs = leaf ? abs(cs) * .6 + .1 : cs;
    vec3 E;
    // outside, off the grid: the ground and the trees see the sky, not the probes at the edge; a nook is still indoors
    if (nook(P) <= 0. && (any(lessThan(P, uMin - .3)) || any(greaterThan(P, uMin + vec3(uN - 1) * uCell + .3)))) E =
      mix(uSkyZen, uSkyHor, .1 + .25 * (1. - abs(n.y))) * (.5 + .5 * n.y) * uT2;
    else E = giEval(giGet(P, n), n) * uT.w;
    if (uSunBit == 1) {
      if ((h.y >> 26 & 1u) == 1u) E += uSunCol * sunFilter(P + n * .02, .06) * (max(cs, 0.) / PI);
    } else if (cs > 0. && uSunCol.g > 0.) {
      vec3 T = normalize(abs(n.y) < .9 ? cross(n, vec3(0., 1., 0.)) : cross(n, vec3(1., 0., 0.))), U = cross(n, T);
      int in_ = zone(Q);
      float rr = min(foot * float(hd) / 65535. * FAR, 1.6), v = 0., w = 0.,
        a0 = fract(float(q) * .754877) * 6.2831853;
      Q += uSunDir * .03;
      // indoors the aimed rays take care of small patches: no need to blur them
      if (aims > 0 && (in_ != 0 || chance > 0.)) rr = 0.;
      for (int i = 0; i < SUNT; i++) {
        float a = a0 + float(i) * 2.3999632, g = rr * sqrt((float(i) + .5) / float(SUNT));
        vec3 S = Q + T * (cos(a) * g) + U * (sin(a) * g);
        if (zone(S) != in_) continue;
        v += sunVis1(S);
        w += 1.;
      }
      E += uSunCol * sunFilter(P + n * .02, rr * 1.3 + .03) * (cs * v / max(w, 1.) / PI);
    }
    for (int i = 0; i < 8; i++) {
      vec3 pc = uPtC[i];
      if (pc.r <= 0.) continue;
      vec3 l = uPtP[i].xyz - P;
      float d2 = dot(l, l);
      float dl = sqrt(d2), nl = dot(n, l) / dl;
      if (dl > abs(uPtP[i].w) || nl <= 0.) continue;
      E += pc * (ptFall(d2, i) * barrier(P, uPtP[i].xyz) * lampVis1(i, l / dl, dl) * nl / PI);
    }
    if (uBounceCol.r > 0.) {
      vec3 b = uBouncePos - P;
      float bd = dot(b, b);
      b *= inversesqrt(bd + 1e-4);
      E += uBounceCol * sat(dot(n, b)) * sat(dot(uBounceN, -b)) / (bd + .35);
    }
#ifdef SHIMMER
    float back = dot(n, vec3(uSunDir.x, -uSunDir.y, uSunDir.z));
    if (back > 0. && uSunDir.y > .03 && P.y > uWaterY) {
      vec3 W;
      float way;
      E += waterBounce(P + n * .05, vec2(-1.), W, way) * (back / PI);
    }
#endif
    L = al * E;
  }
  // each path counts once, whichever way it was found
  L *= transmit(O, d, tq) * float(uRays) / (float(uRays) + float(aims) * chance);
  float m = max(L.r, max(L.g, L.b));
  if (!(m > 1e-7 && m < 2e3)) return;
  o = uvec2(packLight(L), packWay(d));
}
`,
      {
        ...G,
        ...this.aim,
        uHits: { value: this.hits.texture },
        uAimHits: { value: this.aims.texture },
        uT: this.tune,
        uT2: this.outside,
        uSunBit: this.sunBit,
        uSlices: this.slices,
      },
      { defines: { SUNT: 7 } },
    );
    this.mSum = mk(
      PRE +
        GRID +
        /* glsl */ `
uniform usampler2D uShades;
uniform int uFirst, uAims;
layout(location = 0) out highp vec4 o0;
layout(location = 1) out highp vec4 o1;
layout(location = 2) out highp vec4 o2;
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  int R = uRays + uAims;
  vec4 A = vec4(0.), B = vec4(0.), C = vec4(0.);
  for (int q = 0; q < R; q++) {
    uvec2 h = texelFetch(uShades, ivec2(f.x, (f.y - uFirst) * R + q), 0).xy;
    vec3 L = unpackLight(h.x);
    vec4 d = vec4(1., unpackWay(h.y));
    A += L.r * d;
    B += L.g * d;
    C += L.b * d;
  }
  o0 = A / float(uRays);
  o1 = B / float(uRays);
  o2 = C / float(uRays);
}
`,
      { uShades: { value: this.shades.texture }, uAims: this.aim.uAims, uFirst: { value: 0 } },
      {
        blending: T.CustomBlending,
        blendEquation: T.AddEquation,
        blendSrc: T.ConstantAlphaFactor,
        blendDst: T.OneMinusConstantAlphaFactor,
        blendSrcAlpha: T.ConstantAlphaFactor,
        blendDstAlpha: T.OneMinusConstantAlphaFactor,
      },
    );
    this.mPatches = mk(
      common +
        'precision highp int;precision highp usampler2D;\n' +
        GRID +
        aim('uShadow') +
        /* glsl */ `
layout(location = 0) out highp vec4 o;
void main() {
  // the sun that enters a room there: none outdoors, less behind coloured glass
  vec3 P = patchPoint(ivec2(gl_FragCoord.xy)) + uSunDir * .05;
  bool lost = uSunCol.g <= 0. || zone(P) == 0 || (P.y < uWaterY && water(P) > 0);
  o = vec4(lost ? 0. : clamp(lum(sunFilter(P, .06)), .02, 1.), 0., 0., 1.);
}
`,
      { ...G, ...this.aim },
    );
    // around a patch, the edges of the opening also catch the sun and send it inside
    this.mEdges = mk(
      PRE +
        /* glsl */ `
uniform sampler2D uEntering;
layout(location = 0) out highp vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  float w = texelFetch(uEntering, c, 0).r, m = 0.;
  if (w <= 0.) for (int i = 0; i < 25; i++) m = max(m,
    texelFetch(uEntering, clamp(c + ivec2(i % 5, i / 5) - 2, ivec2(0), ivec2(${CELLS - 1})), 0).r);
  o = vec4(max(w, m * .25), 0., 0., 1.);
}
`,
      { uEntering: { value: this.entering.texture } },
    );
    this.mOut = mk(
      PRE +
        GRID +
        /* glsl */ `
uniform sampler2D uA, uB, uC, uState, uDonor;
uniform int uZ;
uniform vec3 uKer;
layout(location = 0) out highp vec4 o0;
layout(location = 1) out highp vec4 o1;
layout(location = 2) out highp vec4 o2;
layout(location = 3) out highp uvec4 o3;
uint p8(float v) {
  return uint(int(round(clamp(v, -1., 1.) * 127.)) + 128);
}
ivec2 at(ivec3 p) {
  return ivec2(p.x + uN.x * p.y, p.z);
}
ivec2 st(ivec3 p) {
  vec4 s = texelFetch(uState, at(p), 0);
  return ivec2(s.r > .5 ? 1 : 0, int(round(s.g * 255.)));
}
void main() {
  ivec3 p = ivec3(ivec2(gl_FragCoord.xy), uZ);
  ivec2 f = ivec2(p.x + uN.x * p.y, p.z);
  bool clear = texelFetch(uState, f, 0).r < .5;
  p += ivec3(round(texelFetch(uDonor, f, 0).xyz * 255.)) - 8;
  f = ivec2(p.x + uN.x * p.y, p.z);
  float w = 4.;
  vec4 A = texelFetch(uA, f, 0) * 4., B = texelFetch(uB, f, 0) * 4., C = texelFetch(uC, f, 0) * 4.;
  // average with the neighbours that can be reached axis by axis without crossing a wall
  for (int i = 0; i < 27; i++) {
    ivec3 e = ivec3(i % 3, (i / 3) % 3, i / 9) - 1;
    int n = abs(e.x) + abs(e.y) + abs(e.z);
    if (n == 0) continue;
    ivec3 c = p;
    bool ok = true;
    for (int a = 0; a < 3 && ok; a++) {
      if (e[a] == 0) continue;
      if ((st(c).y >> (a * 2 + (e[a] > 0 ? 0 : 1)) & 1) == 0) {
        ok = false;
        break;
      }
      c[a] += e[a];
      if (c[a] < 0 || c[a] >= uN[a] || st(c).x == 1) ok = false;
    }
    if (!ok) continue;
    float k = uKer[n - 1];
    if (k <= 0.) continue;
    ivec2 g = at(c);
    A += texelFetch(uA, g, 0) * k;
    B += texelFetch(uB, g, 0) * k;
    C += texelFetch(uC, g, 0) * k;
    w += k;
  }
  o0 = A / w;
  o1 = B / w;
  o2 = C / w;
  // compact version: intensity on 32 bits, direction on 72, probe clear or not
  vec3 c = max(vec3(o0.x, o1.x, o2.x), 1e-9);
  float m = max(c.r, max(c.g, c.b));
  int e = clamp(int(floor(log2(m))) + 1, -15, 16);
  uvec3 q = uvec3(min(floor(c * exp2(float(9 - e)) + .5), 511.));
  vec3 u = o0.yzw / c.r, v = o1.yzw / c.g, t = o2.yzw / c.b;
  o3 = uvec4(q.r | q.g << 9 | q.b << 18 | uint(e + 15) << 27, p8(u.x) | p8(u.y) << 8 | p8(u.z) << 16 | p8(v.x) << 24,
    p8(v.y) | p8(v.z) << 8 | p8(t.x) << 16 | p8(t.y) << 24, p8(t.z) | (clear ? 256u : 0u));
}
`,
      {
        uA: { value: this.atlas.textures[0] },
        uB: { value: this.atlas.textures[1] },
        uC: { value: this.atlas.textures[2] },
        uState: { value: this.state.texture },
        uDonor: { value: this.donor.texture },
        uZ: { value: 0 },
        uKer: this.ker,
      },
    );
    for (const t of [this.atlas, this.state, this.donor]) {
      r.setRenderTarget(t);
      r.clear(true, false, false);
    }
    const gl = r.getContext() as WebGL2RenderingContext;
    for (let z = 0; z < nz; z++) {
      r.setRenderTarget(this.rt3, z);
      for (let i = 0; i < 3; i++) gl.clearBufferfv(gl.COLOR, i, [0, 0, 0, 0]);
      gl.clearBufferuiv(gl.COLOR, 3, [0, 0, 0, 0]);
    }
    r.setRenderTarget(null);
  }
  private pass(fragmentShader: string, uniforms: Record<string, T.IUniform>, o = {}) {
    return new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader,
      uniforms: { ...this.base, ...uniforms },
      depthTest: false,
      depthWrite: false,
      blending: T.NoBlending,
      ...o,
    });
  }
  /** Sorts the triangles the rays will meet: the slow part, about a second. Returns the pass to compile. */
  load(world: Tris): T.Material {
    const tris = split(world),
      geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(tris.pos, 3));
    const tree = gpuBvh(new MeshBVH(geo, { strategy: SAH, targetLeafSize: 4 }), geo, tris),
      v4 = () => ({ value: Array.from({ length: MAXB }, () => new T.Vector4()) });
    this.mTrace = this.pass(
      PRE +
        `#define PILE ${tree.depth + 2}\n` +
        GRID +
        'uniform sampler2D uSunMap;' +
        aim('uSunMap') +
        /* glsl */ `
uniform usampler2D uNo;
uniform sampler2D uTri, uCol;
uniform vec4 uCutA[${MAXB}], uCutB[${MAXB}], uAddA[${MAXB}], uAddB[${MAXB}], uAddC[${MAXB}];
uniform int uNCut, uNAdd, uSunBit, uFirst, uKind;
uniform vec3 uSunDir;
layout(location = 0) out uvec2 o;
// Descent into the triangle tree, both children tested at once. Foliage lets rays through at random according to its
// density, without casting the ray again. reach: nothing matters beyond. shade: stop at the first obstacle, whatever it is
bool castRay(vec3 O, vec3 d, float reach, uint seed, bool shade, out float best, out vec3 bn, out vec3 ba, out bool leaf,
  out bool back) {
  d = mix(d, vec3(1e-7), lessThan(abs(d), vec3(1e-7)));
  vec3 iv = 1. / d, oi = O * iv;
  uint pile[PILE];
  float far[PILE];
  int sp = 0;
  uint cur = 0u;
  int id = -1;
  best = reach;
  bn = ba = vec3(0.);
  leaf = back = false;
  for (int it = 0; it < 4096; it++) {
    if ((cur & 0x80000000u) == 0u) {
      ivec2 c = ivec2(int(cur & 511u) << 2, int(cur >> 9));
      uvec4 a = texelFetch(uNo, c, 0), b = texelFetch(uNo, c + ivec2(1, 0), 0);
      vec3 l0 = uintBitsToFloat(a.xyz) * iv - oi, l1 = uintBitsToFloat(b.xyz) * iv - oi,
        r0 = uintBitsToFloat(texelFetch(uNo, c + ivec2(2, 0), 0).xyz) * iv - oi,
        r1 = uintBitsToFloat(texelFetch(uNo, c + ivec2(3, 0), 0).xyz) * iv - oi, ln = min(l0, l1), lx = max(l0, l1),
        rn = min(r0, r1), rx = max(r0, r1);
      float g0 = max(max(ln.x, ln.y), max(ln.z, 0.)), d0 = max(max(rn.x, rn.y), max(rn.z, 0.));
      bool g = g0 <= min(min(lx.x, lx.y), min(lx.z, best)), e = d0 <= min(min(rx.x, rx.y), min(rx.z, best));
      if (g && e) {
        bool k = g0 <= d0;
        pile[sp] = k ? b.w : a.w;
        far[sp++] = k ? d0 : g0;
        cur = k ? a.w : b.w;
        continue;
      }
      if (g) {
        cur = a.w;
        continue;
      }
      if (e) {
        cur = b.w;
        continue;
      }
    }
    else {
      int i = int(cur & 0xffffffu), n = i + int(cur >> 24 & 127u);
      for (; i < n; i++) {
        ivec2 c = ivec2((i % 682) * 3, i / 682);
        vec4 v = texelFetch(uTri, c, 0);
        vec3 e1 = texelFetch(uTri, c + ivec2(1, 0), 0).xyz, e2 = texelFetch(uTri, c + ivec2(2, 0), 0).xyz,
          pv = cross(d, e2);
        float det = dot(e1, pv);
        if (det == 0.) continue;
        float k = 1. / det;
        vec3 s = O - v.xyz;
        float u = dot(s, pv) * k;
        if (u < -1e-5 || u > 1.00001) continue;
        vec3 q = cross(s, e1);
        float w = dot(d, q) * k;
        if (w < -1e-5 || u + w > 1.00001) continue;
        float t = dot(e2, q) * k;
        if (t <= 0. || t >= best) continue;
        if (v.w > 0. && float(pcg(seed ^ uint(i) * 2654435769u) & 0xffffu) / 65536. < v.w) continue;
        if (uNCut > 0) {
          vec3 h = O + d * t;
          bool hollow = false;
          for (int m = 0; m < uNCut;
            m++) if (all(greaterThan(h, uCutA[m].xyz)) && all(lessThan(h, uCutB[m].xyz))) hollow = true;
          if (hollow) continue;
        }
        best = t;
        id = i;
        back = det < 0.;
        if (shade) return true;
      }
    }
    bool end_ = true;
    while (sp > 0) {
      sp--;
      if (far[sp] < best) {
        cur = pile[sp];
        end_ = false;
        break;
      }
    }
    if (end_) break;
  }
  if (id >= 0) {
    ivec2 c = ivec2((id % 682) * 3, id / 682);
    vec3 n = normalize(cross(texelFetch(uTri, c + ivec2(1, 0), 0).xyz, texelFetch(uTri, c + ivec2(2, 0), 0).xyz));
    bn = back ? -n : n;
    vec4 k = texelFetch(uCol, ivec2(id & 2047, id >> 11), 0);
    ba = k.rgb;
    leaf = k.a > 0.;
  }
  for (int i = 0; i < uNAdd; i++) {
    vec3 a = (uAddA[i].xyz - O) / d, b = (uAddB[i].xyz - O) / d, lo = min(a, b), hi = max(a, b);
    float t0 = max(max(lo.x, lo.y), lo.z), t1 = min(min(hi.x, hi.y), hi.z);
    if (t1 < max(t0, 0.)) continue;
    bool in_ = t0 < 0.;
    float t = in_ ? t1 : t0;
    if (t < best) {
      best = t;
      ba = uAddC[i].rgb;
      leaf = false;
      back = in_;
      vec3 s = in_ ? step(hi, vec3(t1 + 1e-6)) : step(vec3(t0 - 1e-6), lo);
      bn = normalize(-sign(d) * s);
    }
  }
  return best < min(reach, FAR);
}
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  // uKind 0: the rays that stay until the world changes; 1: those aimed at the patches of sun; 2: both, for one slice
  int R = uKind == 0 ? uRays + 6 : uKind == 1 ? uAims : uRays + uAims, q = f.y % R;
  ivec3 p = ivec3(f.x % uN.x, f.x / uN.x, uFirst + f.y / R);
  bool aimed = uKind == 1 || (uKind == 2 && q >= uRays);
  f.y += uFirst * R;
  vec3 O = uMin + vec3(p) * uCell, d;
  // the last six rays, along the axes, only ask whether the next probe is hidden: the one that ran along a roof met all
  // of its rafters, three thousand triangles, and the whole graphics card waited for it
  float reach = q < uRays ? 1e20 : uCell * 1.1, slack = 0.;
  o = uvec2(65535u, 0u);
  if (aimed) {
    if (texelFetch(uPatches, ivec2(0), ${Math.log2(CELLS)}).r <= 0.) return;
    d = aimAt(p, uKind == 1 ? q : q - uRays) - O;
    reach = max(length(d), 1e-3);
    d /= reach;
    slack = .03 + .004 * reach;
  } else d = rayDir(q, rnd2(p));
  uint seed = pcg(uint(f.x) + pcg(uint(f.y) + uint(uSeeds[p.z]) * 7919u));
  float best;
  vec3 bn, ba;
  bool leaf, back;
  if (!castRay(O, d, reach + slack, seed, false, best, bn, ba, leaf, back)) return;
  // something stands in front of the patch
  if (aimed && best < reach - slack) return;
  // light at rest: does this point see the sun? a true ray, more accurate than the shadow map
  bool sun = false;
  if (uSunBit == 1 && (aimed || q < uRays) && (leaf || dot(bn, uSunDir) > 0.)) {
    seed = pcg(seed);
    uint s2 = pcg(seed);
    seed = pcg(s2);
    vec3 jt = (vec3(s2 & 1023u, s2 >> 10 & 1023u, s2 >> 20 & 1023u) / 1023. - .5) * .012;
    float t;
    vec3 a, b;
    bool l, k;
    sun = !castRay(O + d * best + bn * .003, normalize(uSunDir + jt), 1e20, seed, true, t, a, b, l, k);
  }
  uvec2 e = uvec2(round((octE(bn) * .5 + .5) * 255.));
  uvec3 a = uvec3(round(ba * 255.));
  o = uvec2(min(uint(best / FAR * 65535.), 65534u) | e.x << 16 | e.y << 24,
    a.r | a.g << 8 | a.b << 16 | (leaf ? 1u << 24 : 0u) | (back ? 1u << 25 : 0u) | (sun ? 1u << 26 : 0u));
}
`,
      {
        uNo: { value: tree.no },
        uTri: { value: tree.tri },
        uCol: { value: tree.col },
        uCutA: v4(),
        uCutB: v4(),
        uAddA: v4(),
        uAddB: v4(),
        uAddC: v4(),
        uNCut: { value: 0 },
        uNAdd: { value: 0 },
        uSunBit: this.sunBit,
        uFirst: this.first,
        ...this.aim,
        uKind: this.kind,
        uSunMap: this.G.uShadow,
        uSunDir: this.G.uSunDir,
      },
    );
    return this.mTrace;
  }
  private band(t: T.WebGLRenderTarget, m: T.ShaderMaterial, y: number, h: number, x = 0, w = t.width) {
    t.scissorTest = true;
    t.scissor.set(x, y, w, h);
    t.viewport.set(0, 0, t.width, t.height);
    const a = this.r.autoClear;
    this.r.autoClear = false;
    blit(this.r, m, t);
    this.r.autoClear = a;
    t.scissorTest = false;
  }
  /** The world has changed: casts the rays again, slice by slice. */
  retrace() {
    this.traced = 0;
    this.sighting.set(0, 0, 0);
    const zs = [...this.cut, ...this.add].map((b) => ((b.min[2] + b.max[2]) / 2 - this.g.min[2]) / this.g.cell),
      far = (z: number) => zs.reduce((m, c) => Math.min(m, Math.abs(z - c)), 1e9);
    this.order.sort((a, b) => far(a) - far(b) || a - b);
    const u = this.mTrace.uniforms,
      set = (k: string, l: number[], i: number) => u[k].value[i].set(l[0], l[1], l[2], 0);
    this.cut.slice(0, MAXB).forEach((b, i) => {
      set('uCutA', b.min, i);
      set('uCutB', b.max, i);
    });
    this.add.slice(0, MAXB).forEach((b, i) => {
      set('uAddA', b.min, i);
      set('uAddB', b.max, i);
      set('uAddC', b.col ?? [0.4, 0.4, 0.4], i);
    });
    u.uNCut.value = Math.min(MAXB, this.cut.length);
    u.uNAdd.value = Math.min(MAXB, this.add.length);
  }
  /** Casts the rays of a few slices, those closest to the change first; returns the share done. */
  trace(k: number) {
    const nz = this.g.n[2];
    if (this.traced >= nz) return 1;
    const b = Math.min(nz, this.traced + k);
    for (let i = this.traced; i < b; i++) {
      const z = this.order[i];
      this.seeds.value[z] = this.seed.value;
      this.band(this.hits, this.mTrace, z * this.rows, this.rows);
      this.band(this.state, this.mState, z, 1);
    }
    this.traced = b;
    if (b >= nz) this.band(this.donor, this.mDonor, 0, nz);
    return b / nz;
  }
  /**
   * Steady light: at each pass, a slice casts other rays and blends gently with what is known. The noise keeps
   * falling and the smoothing between neighbours, which slightly biases the light, is reduced.
   */
  settle(parts = 1, mix = this.settled ? this.mixMin : 0.1) {
    const nz = this.g.n[2],
      w = Math.ceil(this.W / PART);
    if (this.traced < nz) return;
    // each part traces then relights a strip of probes. The graphics card waits for the longest ray whatever the width of
    // the strip, about a millisecond: all the parts of a frame go in one, and the engine leaves some frames without any
    while (parts > 0 && this.quiet < SETTLED) {
      const z = this.zq,
        n = Math.min(parts, PART - this.part),
        x = this.part * w,
        l = Math.min(n * w, this.W - x);
      if (!this.part) this.seeds.value[z] = 1 + this.quiet;
      if (!this.part && !z) this.findPatches(1 + this.quiet);
      this.aim.uAims.value = AIMED_REST;
      this.first.value = z;
      this.kind.value = 2;
      this.sunBit.value = 1;
      this.mShade.uniforms.uHits.value = this.small.texture;
      this.band(this.small, this.mTrace, 0, this.small.height, x, l);
      this.first.value = 0;
      this.light([[z, 1]], Math.max(mix, 1 / (this.quiet + 2)), x, l);
      this.mShade.uniforms.uHits.value = this.hits.texture;
      this.aim.uAims.value = AIMED;
      this.kind.value = this.sunBit.value = 0;
      this.part += n;
      parts -= n;
      if (this.part < PART) continue;
      this.part = 0;
      this.publish(z - 1, 3);
      if (++this.zq >= nz) {
        this.zq = 0;
        this.quiet++;
        // some smoothing always remains: when a small patch of sun lights a whole room, few rays find it
        const k = Math.min(1, this.quiet / 8);
        this.ker.value.set(2 - 1.5 * k, 1 - 0.75 * k, 0.5 - 0.375 * k);
      }
      this.calm = this.quiet;
    }
  }
  /** Where the sun enters, as the sun map now stands. seed: other points of the same patches. */
  private findPatches(seed: number) {
    this.sighting.set(0, 0, 0);
    this.aim.uAimSeed.value = seed;
    this.aim.uFromSun.value.copy(this.G.uShadowM.value).invert();
    blit(this.r, this.mPatches, this.entering);
    blit(this.r, this.mEdges, this.patches);
  }
  /**
   * What the rays of a few slices bring back, blended with what their probes know. groups: [first slice, how many],
   * BATCH slices at most. All the rays leave in one pass, then come the sums: the graphics card waits for the longest
   * ray of each pass.
   */
  private light(groups: [number, number][], mix: number, x = 0, w = this.W) {
    let n = 0;
    for (const [a, h] of groups) for (let i = 0; i < h; i++) this.slices.value[n++] = a + i;
    if (!n) return;
    this.band(this.shades, this.mShade, 0, n * (this.rays + this.aim.uAims.value), x, w);
    this.mSum.blendAlpha = mix;
    n = 0;
    for (const [a, h] of groups) {
      this.mSum.uniforms.uFirst.value = a - n;
      this.band(this.atlas, this.mSum, a, h, x, w);
      n += h;
    }
  }
  /** Writes h slices into the maps the surfaces read. */
  private publish(a: number, h: number) {
    for (let z = Math.max(0, a); z < Math.min(this.g.n[2], a + h); z++) {
      this.changed.add(z);
      this.mOut.uniforms.uZ.value = z;
      blit(this.r, this.mOut, this.rt3, z);
    }
  }
  /** Light or world changed: back to full smoothing and the fast pace. */
  live() {
    if (this.zq || this.quiet || this.part) this.seeds.value.fill(this.seed.value);
    this.part = 0;
    this.quiet = 0;
    this.zq = 0;
    this.calm = 0;
    this.sighting.set(0, 0, 0);
    this.ker.value.set(2, 1, 0.5);
  }
  private nearby = 0;
  /**
   * Relights k slices of probes. around: depth (in metres) of a moving light, whose slices then come up far more
   * often than the others.
   */
  update(k: number, mix = 0.6, around?: number) {
    const nz = this.g.n[2],
      groups: [number, number][] = [];
    let n = 0;
    const relight = () => {
        this.light(groups, mix);
        for (const [a, h] of groups.splice(0)) this.publish(a, h);
        n = 0;
      },
      add = (a: number, h: number) => {
        // the patches hardly move from one image to the next: each slice aims at them once, until they have
        const slices = this.sighted.subarray(a, a + h);
        if (slices.some((v) => v !== this.sight)) {
          slices.fill(this.sight);
          this.kind.value = 1;
          this.band(this.aims, this.mTrace, a * AIMED, h * AIMED);
          this.kind.value = 0;
        }
        groups.push([a, h]);
        n += h;
      };
    const sun = this.G.uSunDir.value as T.Vector3;
    if (sun.distanceTo(this.sighting) > 0.005) {
      this.findPatches(0);
      this.sighting.copy(sun);
      this.sight++;
    }
    if (around !== undefined) {
      const c = Math.round((around - this.g.min[2]) / this.g.cell),
        a = Math.min(nz - 1, Math.max(0, c - 9)),
        b = Math.max(a + 1, Math.min(nz, c + 10));
      if (this.nearby < a || this.nearby >= b) this.nearby = a;
      const h = Math.min(k - 1, b - this.nearby, BATCH - 1);
      if (h > 0) add(this.nearby, h);
      this.nearby += h;
      k = 1;
    }
    while (k > 0) {
      const h = Math.min(k, nz - this.row, BATCH - n);
      add(this.row, h);
      this.row = (this.row + h) % nz;
      k -= h;
      if (n >= BATCH) relight();
    }
    relight();
  }
  /** Materials that fill the image, to compile ahead. load() gives the last one. */
  get passes() {
    return [this.mState, this.mDonor, this.mPatches, this.mEdges, this.mShade, this.mSum, this.mOut];
  }
  /** Whole grid, several bounces: on loading and when the hour jumps. */
  full(bounces = 5) {
    this.live();
    this.row = 0;
    for (let i = 0; i < bounces; i++) this.update(this.g.n[2], 1);
  }
}
