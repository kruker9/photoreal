import * as T from 'three';
import { download } from '../files';

const quad = new T.Mesh(new T.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1),
  scn = new T.Scene();
scn.add(quad);
export function blit(r: T.WebGLRenderer, m: T.Material, rt: T.WebGLRenderTarget | null, layer = 0, mip = 0) {
  quad.material = m;
  r.setRenderTarget(rt, layer, mip);
  r.render(scn, cam);
}
export const FSV = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}
`;

const N = /* glsl */ `
precision highp float;
varying vec2 vUv;
vec2 hh(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1. + 2. * fract(sin(p) * 43758.5453);
}
float h1(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float gn(vec2 p, float per, float s) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
#define G(o) dot(hh(mod(i+o,per)+s),f-o)
  return mix(mix(G(vec2(0.)), G(vec2(1., 0.)), u.x), mix(G(vec2(0., 1.)), G(vec2(1.)), u.x), u.y);
}
float fbm(vec2 p, float per, float s, int o) {
  float a = .5, r = 0.;
  p *= per;
  for (int i = 0; i < 8; i++) {
    if (i >= o) break;
    r += a * gn(p, per, s + float(i) * 3.1);
    p *= 2.;
    per *= 2.;
    a *= .52;
  }
  return r;
}
vec3 vor(vec2 p, float per, float s) {
  p *= per;
  vec2 i = floor(p), f = fract(p);
  float a = 9., b = 9., id = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), c = mod(i + g, per) + s, o = .5 + .45 * hh(c);
    float d = length(g + o - f);
    if (d < a) {
      b = a;
      a = d;
      id = h1(c);
    } else if (d < b) b = d;
  }
  return vec3(a, b - a, id);
}
float sat(float x) {
  return clamp(x, 0., 1.);
}
`;
const NOISE =
  N +
  /* glsl */ `
void main() {
  vec2 u = vUv;
  float a = fbm(u, 4., 101., 7), b = fbm(u, 8., 113., 7), c = fbm(u, 6., 127., 6), d = fbm(u, 40., 131., 3);
  gl_FragColor = clamp(.5 + vec4(a * 1.45, b * 1.5, c * 1.5, d * 1.7), 0., 1.);
}
`;

const FUSION = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tC, tN, tH;
uniform float uPass;
uniform vec3 uFill; // share of the side of each texture that its image covers
uniform float uTexel;
// images come first row on top, and may be smaller than the layer: turning and scaling them here costs nothing,
// whereas the browser does it on the main thread
vec2 at(float k) {
  return min(vec2(vUv.x, 1. - vUv.y) * k, k - .5 * uTexel);
}
void main() {
  vec3 h = texture2D(tH, at(uFill.z)).rgb;
  gl_FragColor = uPass < .5 ? vec4(texture2D(tC, at(uFill.x)).rgb, h.r) : vec4(texture2D(tN, at(uFill.y)).rgb, h.g);
}
`;

/** Image pack: header size (4 bytes), JSON header { name: [start, length] }, then the AVIF images. */
type Pack = { d: ArrayBuffer; o: number; h: Record<string, [number, number]> };
const read = async (url: string, priority?: RequestPriority): Promise<Pack> => {
  const d = await download(url, priority),
    n = new DataView(d).getUint32(0, true);
  return { d, o: 4 + n, h: JSON.parse(new TextDecoder().decode(new Uint8Array(d, 4, n))) };
};
const RAW = { colorSpaceConversion: 'none', premultiplyAlpha: 'none' } as const;
const decode = ({ d, o, h }: Pack, k: string) => {
  const [a, n] = h[k];
  return createImageBitmap(new Blob([new Uint8Array(d, o + a, n)], { type: 'image/avif' }), RAW);
};
const image = async (p: Pack, k: string, srgb: boolean) => {
  const t = new T.Texture((await decode(p, k)) as any);
  t.flipY = false;
  t.generateMipmaps = false;
  t.minFilter = t.magFilter = T.LinearFilter;
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
};

/** The scans of a level on the GPU. A: colour and height; B: relief, roughness, cavity. One layer per scan. */
export type Layers = {
  A: T.Texture;
  B: T.Texture;
  /** The textures exist at once, so that programs can be compiled meanwhile; the images are in them later. */
  ready: Promise<void>;
  /** Replaces the light scans with the full ones, one image at a time, without stopping play. */
  refine?(alive: () => boolean): Promise<void>;
};
/**
 * full: scans of 2048 pixels. light: 1024 pixels, a quarter of the download and of the memory. progressive: light at
 * first, then replaced during play by the full ones.
 */
export type Detail = 'full' | 'light' | 'progressive';
/** For each layer, the pack and the prefix of its three images (c colour, n relief, h height and cavity). */
type Source = (l: number) => Promise<[Pack, string]>;
/** Rows of an image sent to the GPU at once: a whole scan of 2048 pixels would hold up a frame for 24 ms. */
const STRIP = 512;
/** Lets a frame pass, so that uploads never pile up in one of them. */
const breathe = () => new Promise<void>((ok) => setTimeout(ok, 16));
function stack(r: T.WebGLRenderer, size: number, layers: number, source: Source, finer?: Source): Layers {
  const opt = {
    type: T.UnsignedByteType,
    minFilter: T.LinearMipmapLinearFilter,
    magFilter: T.LinearFilter,
    generateMipmaps: false,
    depthBuffer: false,
    wrapS: T.RepeatWrapping,
    wrapT: T.RepeatWrapping,
    anisotropy: Math.min(16, r.capabilities.getMaxAnisotropy()),
  } as const;
  const A = new T.WebGLArrayRenderTarget(size, size, layers, { ...opt, colorSpace: T.SRGBColorSpace } as any),
    B = new T.WebGLArrayRenderTarget(size, size, layers, opt as any);
  const m = new T.ShaderMaterial({
    vertexShader: FSV,
    fragmentShader: FUSION,
    uniforms: {
      tC: { value: null },
      tN: { value: null },
      tH: { value: null },
      uPass: { value: 0 },
      uFill: { value: new T.Vector3(1, 1, 1) },
      uTexel: { value: 1 / size },
    },
    depthTest: false,
    depthWrite: false,
  });
  let next = 0;
  const layer = async (l: number) => {
    const [p, k] = await source(l),
      images = await Promise.all([image(p, k + 'c', true), image(p, k + 'n', false), image(p, k + 'h', false)]);
    ['tC', 'tN', 'tH'].forEach((u, i) => (m.uniforms[u].value = images[i]));
    for (const [i, t] of [A, B].entries()) {
      m.uniforms.uPass.value = i;
      blit(r, m, t, l);
    }
    for (const t of images) {
      t.dispose();
      (t.image as any as ImageBitmap).close();
    }
  };
  const smaller = (t: T.Texture) => {
    const gl = r.getContext() as WebGL2RenderingContext;
    r.state.bindTexture(gl.TEXTURE_2D_ARRAY, (r.properties.get(t) as any).__webglTexture);
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    r.state.reset();
    r.setRenderTarget(null);
  };
  const worker = async () => {
    for (let l = next++; l < layers; l = next++) await layer(l);
  };
  return {
    A: A.texture,
    B: B.texture,
    ready: Promise.all([worker(), worker(), worker(), worker()]).then(() => {
      smaller(A.texture);
      smaller(B.texture);
    }),
    refine: finer && ((alive) => replace(r, [A, B], m, finer, alive)),
  };
}

/**
 * Replaces the layers one by one during play. Everything is cut into pieces of a few milliseconds, one per frame: the
 * images arrive in strips on textures of their own, are assembled there with their smaller versions, then copied.
 */
async function replace(
  r: T.WebGLRenderer,
  targets: T.WebGLArrayRenderTarget[],
  m: T.ShaderMaterial,
  source: Source,
  alive: () => boolean,
) {
  const gl = r.getContext() as WebGL2RenderingContext,
    { width: size, depth: layers } = targets[0],
    handle = (t: T.Texture) => (r.properties.get(t) as any).__webglTexture as WebGLTexture,
    sheet = (o: ConstructorParameters<typeof T.WebGLRenderTarget>[2]) => {
      const t = new T.WebGLRenderTarget(size, size, { type: T.UnsignedByteType, depthBuffer: false, ...o });
      r.initRenderTarget(t);
      return t;
    },
    received = [T.SRGBColorSpace, T.NoColorSpace, T.NoColorSpace].map((colorSpace) => sheet({ colorSpace })),
    assembled = targets.map((t) =>
      sheet({
        colorSpace: t.texture.colorSpace as T.ColorSpace,
        generateMipmaps: true,
        minFilter: T.LinearMipmapLinearFilter,
      }),
    ),
    from = gl.createFramebuffer(),
    levels = Math.log2(size) + 1;
  const fetch = async (l: number) => {
    const [p, k] = await source(l);
    return Promise.all(
      ['c', 'n', 'h'].map(async (x) => {
        const i = await decode(p, k + x);
        // larger than the layers, when the game asks for small ones
        return i.width > size ? createImageBitmap(i, { ...RAW, resizeWidth: size, resizeHeight: size }) : i;
      }),
    );
  };
  const send = async (image: ImageBitmap, t: T.Texture) => {
    for (let y = 0; y < image.height && alive(); y += STRIP) {
      const strip = await createImageBitmap(image, 0, y, image.width, Math.min(STRIP, image.height - y), RAW);
      await breathe();
      if (!alive()) return;
      r.state.activeTexture(gl.TEXTURE0);
      r.state.bindTexture(gl.TEXTURE_2D, handle(t));
      for (const p of [gl.UNPACK_FLIP_Y_WEBGL, gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL]) gl.pixelStorei(p, false);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, gl.RGBA, gl.UNSIGNED_BYTE, strip);
      strip.close();
    }
    image.close();
  };
  let ahead = fetch(0);
  for (let l = 0; l < layers && alive(); l++) {
    const images = await ahead;
    // decoded while this one is being sent
    if (l + 1 < layers) (ahead = fetch(l + 1)).catch(() => {});
    const fill = images.map((i) => i.width / size);
    for (const [i, image] of images.entries()) await send(image, received[i].texture);
    for (const [i, t] of targets.entries()) {
      await breathe();
      if (!alive()) return;
      ['tC', 'tN', 'tH'].forEach((u, j) => (m.uniforms[u].value = received[j].texture));
      m.uniforms.uPass.value = i;
      m.uniforms.uFill.value.fromArray(fill);
      blit(r, m, assembled[i]); // its smaller versions are made at the end of this pass
      r.setRenderTarget(null);
      r.state.activeTexture(gl.TEXTURE0);
      r.state.bindTexture(gl.TEXTURE_2D_ARRAY, handle(t.texture));
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, from);
      for (let k = 0; k < levels; k++) {
        const side = size >> k;
        gl.framebufferTexture2D(
          gl.READ_FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,
          handle(assembled[i].texture),
          k,
        );
        gl.copyTexSubImage3D(gl.TEXTURE_2D_ARRAY, k, 0, 0, l, 0, 0, side, side);
      }
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
      r.state.reset();
    }
  }
  if (!alive()) return;
  gl.deleteFramebuffer(from);
  for (const t of [...received, ...assembled]) t.dispose();
}

/** One file per scan: the engine's library (assets/scans). */
export const loadScans = (r: T.WebGLRenderer, size: number, urls: string[], finer?: string[]) =>
  stack(
    r,
    size,
    urls.length,
    async (l) => [await read(urls[l]), ''],
    finer && (async (l) => [await read(finer[l], 'low'), '']),
  );

/** Packs of six layers, images named 00c, 00n, 00h, 01c…: props and character. */
export function loadLayers(
  r: T.WebGLRenderer,
  size: number,
  layers: number,
  url: (k: number) => string,
  finer?: (k: number) => string,
) {
  const part = (l: number) => String(l).padStart(2, '0'),
    packs = Array.from({ length: Math.ceil(layers / 6) }, (_, k) => read(url(k)));
  let last: [number, Promise<Pack>] | null = null;
  return stack(
    r,
    size,
    layers,
    async (l) => [await packs[Math.floor(l / 6)], part(l)],
    // the full packs come one after the other, only one in memory
    finer &&
      (async (l) => {
        const k = Math.floor(l / 6);
        if (last?.[0] !== k) last = [k, read(finer(k), 'low')];
        return [await last[1], part(l)];
      }),
  );
}

/**
 * Noise shared by every material, and its copy for the CPU: the game thus knows where the puddles drawn by the GPU
 * are.
 */
export function createNoise(r: T.WebGLRenderer) {
  const C = 1024,
    rt = new T.WebGLRenderTarget(C, C, {
      type: T.UnsignedByteType,
      minFilter: T.LinearMipmapLinearFilter,
      magFilter: T.LinearFilter,
      depthBuffer: false,
      wrapS: T.RepeatWrapping,
      wrapT: T.RepeatWrapping,
      anisotropy: 8,
      generateMipmaps: true,
    });
  blit(r, new T.ShaderMaterial({ vertexShader: FSV, fragmentShader: NOISE, depthTest: false }), rt);
  const px = new Uint8Array(C * C * 4);
  r.readRenderTargetPixels(rt, 0, 0, C, C, px);
  r.setRenderTarget(null);
  const at = (v: number) => ((((v % 1) + 1) % 1) * C) | 0;
  return {
    texture: rt.texture,
    /** texture(uNoise, vec2(x, y))[channel], without filtering. */
    read: (x: number, y: number, channel: 0 | 1 | 2 | 3) => px[(at(y) * C + at(x)) * 4 + channel] / 255,
  };
}
export type Noise = ReturnType<typeof createNoise>;
