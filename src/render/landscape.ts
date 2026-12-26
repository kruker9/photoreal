import * as T from 'three';
import type { CustomMesh, Uniforms } from '../level';

/**
 * The distant outdoors: cloudy sky, valley, forest made of cards facing the player. Lit at any hour by the same sun
 * as the level.
 */
const image = async (b: Blob, srgb: boolean, wrap: T.Wrapping, aniso = 8) => {
  const i = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }),
    t = new T.Texture(i as any);
  t.flipY = false;
  t.premultiplyAlpha = false;
  t.wrapS = wrap;
  t.wrapT = T.ClampToEdgeWrapping;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = aniso;
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
  t.needsUpdate = true;
  return t;
};
/** Photographed sky (clouds) and tree atlas. */
export type Landscape = { sky: T.Texture; treesC: T.Texture; treesN: T.Texture };
export const loadLandscape = async (url: string): Promise<Landscape> => {
  const d = await (await fetch(url)).arrayBuffer(),
    h = new DataView(d).getUint32(0, true),
    t = JSON.parse(new TextDecoder().decode(new Uint8Array(d, 4, h))) as Record<string, [number, number]>,
    b = (n: string) => new Blob([new Uint8Array(d, 4 + h + t[n][0], t[n][1])], { type: 'image/webp' });
  const [sky, treesC, treesN] = await Promise.all([
    image(b('sky'), false, T.RepeatWrapping),
    image(b('trees_c'), true, T.ClampToEdgeWrapping),
    image(b('trees_n'), false, T.ClampToEdgeWrapping),
  ]);
  return { sky, treesC, treesN };
};

const MIST = /* glsl */ `
// diffuse light received outdoors, far from the probes
vec3 outdoorE(vec3 n) {
  vec3 h = mix(uSkyZen, uSkyHor, .45);
  return (mix(h * .16 + uSunCol * max(uSunDir.y, 0.) * .018, h * .92, .5 + .5 * n.y)) * 1.15;
}
`;
export const SKY_FRAG = /* glsl */ `
layout(location = 0) out highp vec4 oCol;
layout(location = 1) out highp vec4 oNrm;
in vec3 vW;
uniform sampler2D uClouds;
uniform vec3 uNua;
uniform vec4 uNu;
void main() {
  vec3 d = normalize(vW);
  vec3 c = clearSky(d);
  float el = asin(clamp(d.y, 0., 1.)) * 57.29578;
  if (el > .8) {
    vec2 u = vec2(atan(d.z, d.x) * .15915494 - uNu.x + .5 + uTime * uNu.y, sqrt(el / 90.));
    vec2 gx = dFdx(u), gy = dFdy(u);
    gx.x -= round(gx.x);
    gy.x -= round(gy.x);
    vec4 n = textureGrad(uClouds, u, gx, gy);
    float a = n.r * smoothstep(1.2, 6., el) * uNu.z, k = clamp(n.g / max(1. - n.g, .12), 0., 3.) * .62,
      m = max(dot(d, uSunDir), 0.);
    // cloud: ambient sky below, sun above, thin edges that catch fire near the sun
    vec3 am = mix(uSkyHor, uSkyZen, .45) * (.42 + .36 * k) * mix(1., .75, uNight),
      so = uNua * k * (.055 + .05 * pow(m, 3.) + .30 * pow(m, 18.) * (1. - .72 * a) + .9 * pow(m, 160.) * (1. - a));
    c = mix(c, am + so, a);
  }
  oCol = vec4(c * uOutdoorExposure, 0.);
  oNrm = vec4(.5, 1., .5, 1.);
}
`;

const TREE_VERT = /* glsl */ `
in vec4 aP, aI, aR;
in vec2 aD;
uniform float uTime;
out vec2 vU;
out vec3 vW;
out vec3 vI;
flat out vec2 vX;
invariant gl_Position;
void main() {
  vec2 v = normalize(cameraPosition.xz - aP.xz);
  vec3 r = vec3(v.y, 0., -v.x);
  float f = aI.x < 0. ? -1. : 1., d = distance(cameraPosition.xz, aP.xz);
  float hy = position.y * aD.y * aP.w, ve = sin(uTime * .9 + aI.w * 40.) + .5 * sin(uTime * 2.3 + aI.w * 90.);
  vec3 p = aP.xyz + r * (position.x * aD.x * aP.w * f + ve * .0022 * hy * smoothstep(140., 20., d))
    +vec3(0., hy, 0.);
  vU = (aR.xy + vec2(position.x + .5, 1. - position.y) * aR.zw) / 2048.;
  vW = p;
  vI = aI.yzw;
  vX = v;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}
`;
const THRESHOLD = /* glsl */ `
uniform sampler2D uTreeC;
float al(vec2 u) {
  vec2 d = fwidth(u) * 2048.;
  float l = max(0., log2(max(d.x, d.y)));
  return texture(uTreeC, u, -.5).a - .44 / (1. + .30 * l);
}
`;
const TREE_DEPTH = /* glsl */ `
precision highp float;
in vec2 vU;
out highp vec4 o;
${THRESHOLD}void main() {
  if (al(vU) < 0.) discard;
  o = vec4(1.);
}
`;
const TREE_FRAG =
  THRESHOLD +
  MIST +
  /* glsl */ `
layout(location = 0) out highp vec4 oCol;
layout(location = 1) out highp vec4 oNrm;
in vec2 vU;
in vec3 vW, vI;
flat in vec2 vX;
uniform sampler2D uTreeN;
void main() {
  if (al(vU) < 0.) discard;
  vec4 c = texture(uTreeC, vU, -.5), q = texture(uTreeN, vU, -.5);
  vec2 xy = q.xy * 2. - 1.;
  vec3 T = vec3(vX.x, 0., vX.y), Rr = vec3(vX.y, 0., -vX.x);
  vec3 n = normalize(Rr * xy.x + vec3(0., 1., 0.) * xy.y + T * sqrt(max(1. - dot(xy, xy), .02)));
  float fe = q.w;
  vec3 a = c.rgb * mix(vec3(1.), mix(vec3(.62, .72, .46), vec3(.98, .92, .62), vI.x), fe) * vI.y;
  vec3 V = normalize(cameraPosition - vW);
  float nl = dot(n, uSunDir), ds = max(dot(-V, uSunDir), 0.);
  vec3 col = a * outdoorE(normalize(n + vec3(0., .25, 0.))) * q.z
    +uSunCol * a / PI * (max(nl * .8 + .2 * fe, 0.) * mix(.35, 1., q.z) + fe * vec3(1.25, 1.15, .5)
    * (max(-nl, 0.) * .35 + .55 * pow(ds, 5.)) * q.z);
  col = mist(col, vW);
  oCol = vec4(col * uOutdoorExposure, 0.);
  oNrm = vec4(n * .5 + .5, .9);
}
`;
const VAL_VERT = /* glsl */ `
out vec3 vW, vN;
out float vD;
invariant gl_Position;
void main() {
  vW = position;
  vN = normal;
  vD = uv.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`;
const VAL_FRAG =
  MIST +
  /* glsl */ `
layout(location = 0) out highp vec4 oCol;
layout(location = 1) out highp vec4 oNrm;
in vec3 vW, vN;
in float vD;
float treetops(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float m = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), h = vec2(h12(i + g), h12(i + g + 17.3));
    float d = length(g + .15 + .7 * h - f);
    m = max(m, (1. - d * 1.05) * (.7 + .5 * h.x));
  }
  return m;
}
void main() {
  float dist = distance(cameraPosition, vW), px = dist * .0006;
  vec3 N = normalize(vN);
  float g = texture(uNoise, vW.xz * .0031).g, g2 = texture(uNoise, vW.xz * .017).r,
    g3 = texture(uNoise, vW.xz * .11).a;
  // forest: one bump per treetop, fading out when it becomes finer than a pixel
  float e = 6.5, k = smoothstep(e * .9, e * .18, px);
  vec2 p = vW.xz / e;
  float c0 = treetops(p), cx = treetops(p + vec2(.12, 0.)), cz = treetops(p + vec2(0., .12));
  float pre = smoothstep(.56, .66, g + .12 * (g2 - .5)) * smoothstep(1200., 300., dist),
    roc = smoothstep(.62, .45, N.y + .25 * (g2 - .5)) * smoothstep(180., 420., vW.y);
  float bo = (1. - pre) * (1. - roc) * smoothstep(4., 22., vD);
  vec3 n = normalize(N - vec3(cx - c0, 0., cz - c0) * (4.2 * k * bo) - vec3(g3 - .5, 0., g2 - .5) * .35);
  vec3 a = mix(vec3(.030, .047, .022), vec3(.052, .070, .028), g3) * (.55 + .9 * mix(.5, max(c0, 0.), k));
  a = mix(a, vec3(.095, .115, .042) * (.7 + .6 * g3), pre);
  a = mix(a, vec3(.17, .16, .145) * (.55 + .8 * g2), roc);
  a = mix(mix(vec3(.12, .105, .07), vec3(.075, .09, .035), smoothstep(2., 9., vD)) * (.6 + .8 * g3), a,
    smoothstep(3., 16., vD));
  a *= 1. - .5 * smoothstep(.6, -.2, vD);
  float ao = mix(1., .45 + .55 * sat(c0 * 1.6), k * bo);
  vec3 V = normalize(cameraPosition - vW);
  float nl = max(dot(n, uSunDir), 0.) * smoothstep(-.06, .10, dot(N, uSunDir) + .03);
  vec3 col = a * (outdoorE(n) * ao + uSunCol / PI * (nl * ao + .10 * bo * pow(max(dot(-V, uSunDir), 0.), 4.)));
  oCol = vec4(mist(col, vW) * uOutdoorExposure, 0.);
  oNrm = vec4(n * .5 + .5, 1.);
}
`;
/** Species in the engine's atlas: x, y, width, height in pixels out of 2048, then width and height in metres. */
export const TREES: Record<string, number[]> = {
  fir1: [0, 0, 368, 1024, 6.83, 19.006],
  fir2: [368, 0, 368, 1024, 6.83, 19.006],
  fir3: [736, 0, 416, 1024, 6.133, 15.096],
  fir4: [1152, 0, 448, 1024, 6.392, 14.609],
  pin1: [1600, 0, 448, 1024, 8.953, 20.464],
  broadleaf1: [0, 1024, 1024, 824, 24.561, 19.764],
  broadleaf2: [1024, 1024, 512, 540, 4.369, 4.608],
  broadleaf3: [1536, 1024, 512, 540, 4.405, 4.646],
  bush1: [1024, 1564, 512, 484, 4.258, 4.025],
  bush2: [1536, 1564, 512, 484, 4.119, 3.894],
};
/**
 * Four numbers per tree. p: foot x, y, z and scale. i: rank in TREES plus one (negative: flipped), tint, brightness,
 * random.
 */
export type Woods = { p: number[]; i: number[] };
/**
 * Distant landscape: a wooded terrain and trees as cards facing the player, by the thousands. terrain: positions,
 * normals, and in uv.x the distance to the shore in metres (negative under water; 400 far from any water).
 */
export function landscape(
  terrain: T.BufferGeometry,
  wood: Woods,
  tx: Pick<Landscape, 'treesC' | 'treesN'>,
  { uniforms: G, common: COMMON }: { uniforms: Uniforms; common: string },
  /** Where the player stands: the forest is split into sectors around this point. */
  [cx, cz]: [number, number] = [0, 0],
  atlas = TREES,
): CustomMesh[] {
  const un = { ...G, uTreeC: { value: tx.treesC }, uTreeN: { value: tx.treesN } },
    base = { glslVersion: T.GLSL3, depthFunc: T.LessEqualDepth } as const,
    L: CustomMesh[] = [];
  {
    const m = new T.ShaderMaterial({
      ...base,
      name: 'valley',
      vertexShader: '',
      fragmentShader: COMMON + VAL_FRAG,
      uniforms: un,
    });
    m.vertexShader = VAL_VERT;
    const d = new T.ShaderMaterial({
      name: 'd-valley',
      vertexShader:
        'varying float q;invariant gl_Position;void main(){q=0.;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying float q;void main(){gl_FragColor=vec4(1.);}',
      colorWrite: false,
    });
    const o = new T.Mesh(terrain, m);
    o.frustumCulled = false;
    L.push({ o, m, d });
  }
  if (!wood.p.length) return L;
  // forest: one sheet of cards per sector, to draw only what is ahead
  const vs = TREE_VERT,
    m = new T.ShaderMaterial({
      ...base,
      name: 'trees',
      vertexShader: vs,
      fragmentShader: COMMON + TREE_FRAG,
      uniforms: un,
      side: T.DoubleSide,
    }),
    d = new T.ShaderMaterial({
      ...base,
      name: 'd-trees',
      vertexShader: vs,
      fragmentShader: TREE_DEPTH.replace('precision highp float;', ''),
      uniforms: un,
      side: T.DoubleSide,
      colorWrite: false,
    });
  const names = Object.keys(atlas),
    S = new Map<string, number[]>(),
    n = wood.p.length / 4;
  for (let i = 0; i < n; i++) {
    const x = wood.p[i * 4],
      z = wood.p[i * 4 + 2],
      r = Math.hypot(x - cx, z - cz),
      k = Math.floor((Math.atan2(x - cx, cz - z) / Math.PI + 1) * 9) + (r < 45 ? 'a' : r < 240 ? 'b' : 'c');
    let a = S.get(k);
    if (!a) S.set(k, (a = []));
    a.push(i);
  }
  for (const ids of S.values()) {
    const g = new T.InstancedBufferGeometry(),
      P = new Float32Array(ids.length * 4),
      I = new Float32Array(ids.length * 4),
      Q = new Float32Array(ids.length * 4),
      D = new Float32Array(ids.length * 2),
      b = new T.Box3();
    g.setAttribute('position', new T.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    ids.forEach((id, j) => {
      const t = atlas[names[Math.abs(wood.i[id * 4]) - 1]],
        s = wood.p[id * 4 + 3],
        x = wood.p[id * 4],
        y = wood.p[id * 4 + 1],
        z = wood.p[id * 4 + 2];
      P.set([x, y, z, s], j * 4);
      I.set(wood.i.slice(id * 4, id * 4 + 4), j * 4);
      Q.set(t.slice(0, 4), j * 4);
      D.set([t[4], t[5]], j * 2);
      const w = (t[4] * s) / 2;
      b.expandByPoint(new T.Vector3(x - w, y, z - w));
      b.expandByPoint(new T.Vector3(x + w, y + t[5] * s, z + w));
    });
    g.setAttribute('aP', new T.InstancedBufferAttribute(P, 4));
    g.setAttribute('aI', new T.InstancedBufferAttribute(I, 4));
    g.setAttribute('aR', new T.InstancedBufferAttribute(Q, 4));
    g.setAttribute('aD', new T.InstancedBufferAttribute(D, 2));
    g.instanceCount = ids.length;
    g.boundingSphere = b.getBoundingSphere(new T.Sphere());
    g.boundingBox = b;
    L.push({ o: new T.Mesh(g, m), m, d });
  }
  return L;
}
