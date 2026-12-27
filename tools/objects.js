// Turns models (.glb or .gltf) into the scanned objects of a game: textures side by side in an atlas, triangles nobody
// sees taken out, and two lighter versions for the distance, judged by eye (see lighter.js).
//   node objects.js <file or folder>… <output/name> [--split] [--detail 1]
// --split makes one object of each top node of a file, named file/node. --detail 0.5 halves the size of the textures.
// Writes name.bin (the models), name0.bin, name1.bin… (the textures) and their light twins name0-light.bin…
// Needs: npm install --save-dev sharp meshoptimizer @gltf-transform/core @gltf-transform/extensions
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { getBounds, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import { versions } from './lighter.js';
import { writePack } from './packs.js';

/** Side of an atlas layer, and of its smallest cell. */
const SIDE = 2048,
  CELL = 256;
/** Pixels of texture for a metre of object. */
const DENSITY = 1600;
/** Side of the small copy of each layer, for the eye that judges the lighter versions. */
const THUMB = 512;

/** @typedef {import('@gltf-transform/core').Material} Material */
/** @typedef {import('@gltf-transform/core').Texture} Texture */
/** @typedef {import('@gltf-transform/core').Node} Node */
/** @typedef {{ key: string, material: Material | null, cutout: boolean, side: number, repeat: number, layer: number, x: number, y: number }} Cell */
/** @typedef {{ cell: Cell, position: Float32Array, normal: Float32Array, uv: Float32Array, index: Uint32Array }} Part */
/** @typedef {{ name: string, cutout: boolean, parts: Part[], size: number[] }} Model */

const args = process.argv.slice(2),
  split = take('--split'),
  detail = Number(take('--detail', true) ?? 1),
  out = args.pop();
if (!out || !args.length || !(detail > 0)) {
  console.log('node objects.js <file or folder>… <output/name> [--split] [--detail 1]');
  process.exit(1);
}
/** Takes an option out of the command line. */
function take(/** @type {string} */ name, value = false) {
  const i = args.indexOf(name);
  return i < 0 ? undefined : args.splice(i, value ? 2 : 1).at(-1);
}

/**
 * Every model of a folder, sub-folders included.
 * @returns {string[]}
 */
const find = (/** @type {string} */ p) =>
  statSync(p).isDirectory()
    ? readdirSync(p)
        .sort()
        .flatMap((f) => find(join(p, f)))
    : /\.(glb|gltf)$/i.test(p)
      ? [p]
      : [];

/** @type {Map<string, Cell>} */
const cells = new Map();
const near = (/** @type {number} */ v) => 2 ** Math.round(Math.log2(v));

/** Reads one object: the meshes under these nodes, in metres, standing on the ground at the origin. */
function read(/** @type {string} */ file, /** @type {string} */ name, /** @type {Node[]} */ nodes) {
  /** @type {{ prim: import('@gltf-transform/core').Primitive, matrix: number[] }[]} */
  const found = [];
  for (const top of nodes)
    top.traverse((n) => {
      for (const prim of n.getMesh()?.listPrimitives() ?? [])
        if (prim.getMode() === 4 && prim.getAttribute('POSITION')) found.push({ prim, matrix: n.getWorldMatrix() });
    });
  if (!found.length) return null;
  const low = [Infinity, Infinity, Infinity],
    high = [-Infinity, -Infinity, -Infinity];
  for (const n of nodes) {
    const { min, max } = getBounds(n);
    for (let c = 0; c < 3; c++) [low[c], high[c]] = [Math.min(low[c], min[c]), Math.max(high[c], max[c])];
  }
  const size = high.map((v, c) => v - low[c]),
    origin = [(low[0] + high[0]) / 2, low[1], (low[2] + high[2]) / 2],
    triangles = (/** @type {typeof found} */ l) =>
      l.reduce((s, { prim }) => s + (prim.getIndices() ?? prim.getAttribute('POSITION')).getCount(), 0),
    see = (/** @type {Material | null} */ m) => !!m && m.getAlphaMode() !== 'OPAQUE' && !!m.getBaseColorTexture(),
    // an object is cut out when most of it is: a plant, not a chest with a glass lid
    cutout = triangles(found.filter(({ prim }) => see(prim.getMaterial()))) > triangles(found) / 2;
  const parts = found.map(({ prim, matrix: m }) => {
    const material = prim.getMaterial(),
      info = material?.getBaseColorTextureInfo(),
      P = prim.getAttribute('POSITION'),
      N = prim.getAttribute('NORMAL'),
      U = prim.getAttribute('TEXCOORD_' + (info?.getTexCoord() ?? 0)),
      count = P.getCount(),
      position = new Float32Array(count * 3),
      normal = new Float32Array(count * 3),
      uv = new Float32Array(count * 2),
      index = new Uint32Array(prim.getIndices()?.getArray() ?? Array.from({ length: count }, (_, i) => i)),
      /** @type {any} */
      move = info?.getExtension('KHR_texture_transform'),
      [ox, oy] = move?.getOffset() ?? [0, 0],
      [sx, sy] = move?.getScale() ?? [1, 1],
      // directions follow the inverse transpose of the placement
      k = [
        m[5] * m[10] - m[6] * m[9],
        m[6] * m[8] - m[4] * m[10],
        m[4] * m[9] - m[5] * m[8],
        m[9] * m[2] - m[10] * m[1],
        m[10] * m[0] - m[8] * m[2],
        m[8] * m[1] - m[9] * m[0],
        m[1] * m[6] - m[2] * m[5],
        m[2] * m[4] - m[0] * m[6],
        m[0] * m[5] - m[1] * m[4],
      ],
      mirrored = m[0] * k[0] + m[1] * k[1] + m[2] * k[2] < 0 ? -1 : 1,
      v = [0, 0, 0];
    for (let i = 0; i < count; i++) {
      P.getElement(i, v);
      for (let c = 0; c < 3; c++)
        position[i * 3 + c] = m[c] * v[0] + m[4 + c] * v[1] + m[8 + c] * v[2] + m[12 + c] - origin[c];
      if (N) {
        N.getElement(i, v);
        const d = [0, 1, 2].map((c) => (k[c] * v[0] + k[3 + c] * v[1] + k[6 + c] * v[2]) * mirrored),
          l = Math.hypot(...d) || 1;
        for (let c = 0; c < 3; c++) normal[i * 3 + c] = d[c] / l;
      }
      if (U) {
        U.getElement(i, v);
        uv[i * 2] = v[0] * sx + ox;
        uv[i * 2 + 1] = v[1] * sy + oy;
      }
    }
    if (mirrored < 0) for (let t = 0; t < index.length; t += 3) [index[t], index[t + 1]] = [index[t + 1], index[t]];
    if (!N) smooth(position, normal, index);
    // the texture starts at zero, and repeats a whole number of times
    let repeat = 1;
    for (let c = 0; c < 2; c++) {
      let [a, b] = [Infinity, -Infinity];
      for (let i = c; i < uv.length; i += 2) [a, b] = [Math.min(a, uv[i]), Math.max(b, uv[i])];
      const start = Math.floor(a + 0.01);
      for (let i = c; i < uv.length; i += 2) uv[i] -= start;
      repeat = Math.max(repeat, Math.ceil(b - start - 0.01));
    }
    repeat = near(repeat) < repeat ? near(repeat) * 2 : near(repeat);
    if (repeat > 8) console.warn(`${name}: a texture repeats ${repeat} times; make it a material of the level instead`);
    const image = material?.getBaseColorTexture() ?? material?.getNormalTexture(),
      source = Math.max(...(image?.getSize() ?? [CELL])) * repeat,
      wanted = near(Math.hypot(...size) * 0.75 * DENSITY * detail),
      side = image ? Math.min(SIDE, source, Math.max(CELL, wanted)) : CELL,
      key = [
        file,
        material ? file && material.getName() + '#' + materials.indexOf(material) : '',
        cutout,
        repeat,
      ].join();
    let cell = cells.get(key);
    if (!cell) cells.set(key, (cell = { key, material, cutout, side: 0, repeat, layer: 0, x: 0, y: 0 }));
    cell.side = Math.max(cell.side, Math.max(CELL, near(side)));
    return { cell, position, normal, uv, index };
  });
  return { name, cutout, parts, size };
}
/** Normals of a model that has none. */
function smooth(/** @type {Float32Array} */ P, /** @type {Float32Array} */ N, /** @type {Uint32Array} */ index) {
  for (let t = 0; t < index.length; t += 3) {
    const [a, b, c] = [index[t] * 3, index[t + 1] * 3, index[t + 2] * 3],
      [x, y, z] = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]],
      [u, v, w] = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]],
      n = [y * w - z * v, z * u - x * w, x * v - y * u];
    for (const i of [a, b, c]) for (let k = 0; k < 3; k++) N[i + k] += n[k];
  }
  for (let i = 0; i < N.length; i += 3) {
    const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1;
    for (let k = 0; k < 3; k++) N[i + k] /= l;
  }
}

/** Gives each cell its place, the largest first: their sides are powers of two, so nothing is lost. */
function arrange() {
  let k = 0;
  for (const c of [...cells.values()].sort((a, b) => b.side - a.side)) {
    const per = (SIDE / CELL) ** 2,
      i = k % per;
    c.layer = Math.floor(k / per);
    for (let b = 0; 1 << (2 * b) < per; b++) {
      c.x += ((i >> (2 * b)) & 1) * CELL * (1 << b);
      c.y += ((i >> (2 * b + 1)) & 1) * CELL * (1 << b);
    }
    k += (c.side / CELL) ** 2;
  }
  return Math.ceil(k / (SIDE / CELL) ** 2);
}

const linear = (/** @type {number} */ v) => (v / 255) ** 2.2,
  screen = (/** @type {number} */ v) => Math.min(1, Math.max(0, v)) ** (1 / 2.2) * 255;
/** An image of a material at the size of its cell, four channels; a plain colour without one. */
async function image(
  /** @type {Cell} */ { side, repeat },
  /** @type {Texture | null | undefined} */ t,
  /** @type {number[]} */ plain,
) {
  const n = side / repeat,
    data = t?.getImage(),
    one = data
      ? await sharp(data)
          .toColourspace('srgb')
          .ensureAlpha()
          .resize(n, n, { fit: 'fill', kernel: 'lanczos3' })
          .raw()
          .toBuffer()
      : Buffer.alloc(n * n * 4, Buffer.from(plain));
  if (repeat === 1) return one;
  const all = Buffer.alloc(side * side * 4);
  for (let y = 0; y < side; y++)
    for (let x = 0; x < repeat; x++) one.copy(all, (y * side + x * n) * 4, (y % n) * n * 4, ((y % n) + 1) * n * 4);
  return all;
}
/** Colour of the leaves spread around them, so that their edges do not take the colour of the background. */
function spread(/** @type {Buffer} */ d, /** @type {number} */ side) {
  /** @type {{ n: number, c: Float32Array }[]} */
  const steps = [{ n: side, c: new Float32Array(side * side * 4) }];
  for (let i = 0; i < side * side; i++) {
    const a = d[i * 4 + 3] > 110 ? 1 : 0;
    for (let c = 0; c < 3; c++) steps[0].c[i * 4 + c] = d[i * 4 + c] * a;
    steps[0].c[i * 4 + 3] = a;
  }
  for (let n = side / 2; n >= 1; n /= 2) {
    const from = steps[steps.length - 1].c,
      c = new Float32Array(n * n * 4);
    for (let y = 0; y < n * 2; y++)
      for (let x = 0; x < n * 2; x++)
        for (let k = 0; k < 4; k++) c[((y >> 1) * n + (x >> 1)) * 4 + k] += from[(y * n * 2 + x) * 4 + k];
    steps.push({ n, c });
  }
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      const i = (y * side + x) * 4;
      if (d[i + 3] > 110) continue;
      const s = steps.findIndex(({ n, c }, k) => c[((y >> k) * n + (x >> k)) * 4 + 3] > 0);
      if (s < 0) continue;
      const { n, c } = steps[s],
        j = ((y >> s) * n + (x >> s)) * 4;
      for (let k = 0; k < 3; k++) d[i + k] = c[j + k] / c[j + 3];
    }
}
/**
 * A map of roughness alone, stored where roughness and metal are expected, would be read as metal: a rock would turn
 * black in the shade. Its three channels are the same.
 */
function grey(/** @type {Buffer} */ d) {
  let gap = 0;
  for (let i = 0; i < d.length; i += 4) gap += Math.abs(d[i + 1] - d[i + 2]) + Math.abs(d[i + 1] - d[i]);
  return gap / (d.length / 4) < 4;
}
/** The three images of a layer: colour; relief and roughness; metal or transparency, then cavities. */
async function paint(/** @type {number} */ layer) {
  const colour = Buffer.alloc(SIDE * SIDE * 3, 110),
    relief = Buffer.alloc(SIDE * SIDE * 3, Buffer.from([128, 128, 200])),
    matter = Buffer.alloc(SIDE * SIDE * 3, Buffer.from([0, 255, 0]));
  for (const cell of cells.values()) {
    if (cell.layer !== layer) continue;
    const { material: m, side, x, y } = cell,
      C = await image(cell, m?.getBaseColorTexture(), [255, 255, 255, 255]),
      N = await image(cell, m?.getNormalTexture(), [128, 128, 255, 255]),
      R = await image(cell, m?.getMetallicRoughnessTexture(), [255, 255, 255, 255]),
      O = await image(cell, m?.getOcclusionTexture(), [255, 255, 255, 255]),
      tint = m?.getBaseColorFactor() ?? [0.5, 0.5, 0.5, 1],
      [rough, bump, cavity] = [
        m?.getRoughnessFactor() ?? 0.7,
        m?.getNormalScale() ?? 1,
        m?.getOcclusionStrength() ?? 1,
      ];
    let metal = m?.getMetallicFactor() ?? 0;
    if (cell.cutout) spread(C, side);
    if (metal && m?.getMetallicRoughnessTexture() && grey(R)) {
      console.warn(`${m.getName()}: its roughness map says nothing of the metal, taken as 0`);
      metal = 0;
    }
    for (let j = 0; j < side; j++)
      for (let i = 0; i < side; i++) {
        const s = (j * side + i) * 4,
          d = ((y + j) * SIDE + x + i) * 3;
        for (let c = 0; c < 3; c++) colour[d + c] = tint[c] === 1 ? C[s + c] : screen(linear(C[s + c]) * tint[c]);
        for (let c = 0; c < 2; c++) relief[d + c] = 127.5 + Math.max(-127, Math.min(127, (N[s + c] - 127.5) * bump));
        relief[d + 2] = R[s + 1] * rough;
        matter[d] = matter[d + 2] = cell.cutout ? C[s + 3] * tint[3] : R[s + 2] * metal;
        matter[d + 1] = 255 - (255 - O[s]) * cavity;
      }
  }
  const raw = { raw: { width: SIDE, height: SIDE, channels: /** @type {const} */ (3) } },
    key = String(layer).padStart(2, '0'),
    save = async (/** @type {number} */ side, /** @type {number[]} */ quality) => {
      const avif = (/** @type {Buffer} */ d, /** @type {number} */ q, chromaSubsampling = '4:4:4', w = side) =>
        sharp(d, raw).resize(w).avif({ quality: q, effort: 3, chromaSubsampling }).toBuffer();
      return [
        { k: key + 'c', image: await avif(colour, quality[0], '4:2:0') },
        { k: key + 'n', image: await avif(relief, quality[1]) },
        { k: key + 'h', image: await avif(matter, quality[2], '4:4:4', side === SIDE ? side : side / 2) },
      ];
    };
  return {
    full: await save(SIDE, [70, 68, 64]),
    light: await save(SIDE / 2, [60, 60, 58]),
    small: { side: THUMB, bits: 3, rgb: await sharp(colour, raw).resize(THUMB, THUMB).raw().toBuffer() },
  };
}

// ---- reading
/** @type {Model[]} */
const models = [];
/** @type {Material[]} */
let materials = [];
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }),
  files = args.flatMap(find);
await MeshoptDecoder.ready;
for (const file of files) {
  const root = (await io.read(file)).getRoot(),
    // scene.gltf in a folder of its own takes the name of the folder
    own = basename(file, extname(file)),
    name = own === 'scene' ? basename(dirname(file)) : own,
    tops = (root.getDefaultScene() ?? root.listScenes()[0]).listChildren();
  materials = root.listMaterials();
  for (const [i, nodes] of split ? tops.map((n) => [n]).entries() : [/** @type {const} */ ([0, tops])]) {
    const m = read(file, split ? `${name}/${nodes[0].getName() || i}` : name, nodes);
    if (m) models.push(m);
  }
}
if (!models.length) throw new Error('no model found in ' + args.join(', '));

// ---- textures
const layers = arrange(),
  /** @type {import('./lighter.js').Thumbnail[]} */
  atlas = [],
  /** @type {{ k: string, image: Buffer }[]} */
  full = [],
  /** @type {typeof full} */
  light = [];
if (!existsSync(dirname(out))) mkdirSync(dirname(out), { recursive: true });
for (let l = 0; l < layers; l++) {
  const p = await paint(l);
  atlas.push(p.small);
  full.push(...p.full);
  light.push(...p.light);
  if (l % 6 === 5 || l === layers - 1) {
    const k = Math.floor(l / 6);
    writePack(`${out}${k}.bin`, full.splice(0));
    writePack(`${out}${k}-light.bin`, light.splice(0));
  }
}

// ---- models
/** @type {Buffer[]} */
const body = [];
let length = 0;
const store = (/** @type {Float32Array | Int16Array | Uint16Array | Uint8Array | Uint32Array} */ a) => {
  const at = length,
    d = Buffer.from(a.buffer, a.byteOffset, a.byteLength),
    pad = Buffer.alloc(-d.length & 3);
  body.push(d, pad);
  length += d.length + pad.length;
  return [at, a.length];
};
/** @type {object[]} */
const obj = [];
for (const { name, cutout, parts, size } of models) {
  const count = parts.reduce((s, p) => s + p.position.length / 3, 0),
    mesh = {
      position: new Float32Array(count * 3),
      normal: new Float32Array(count * 3),
      uv: new Float32Array(count * 2),
      layer: new Uint8Array(count),
      index: new Uint32Array(parts.reduce((s, p) => s + p.index.length, 0)),
      cutout,
    };
  let [v, t] = [0, 0];
  for (const { cell, position, normal, uv, index } of parts) {
    mesh.position.set(position, v * 3);
    mesh.normal.set(normal, v * 3);
    for (let i = 0; i < uv.length; i += 2) {
      const at = [0, 1].map((c) => Math.min(1, Math.max(0, uv[i + c] / cell.repeat)) * cell.side);
      mesh.uv[v * 2 + i] = (cell.x + at[0]) / SIDE;
      mesh.uv[v * 2 + i + 1] = 1 - (cell.y + at[1]) / SIDE;
    }
    mesh.layer.fill(cell.layer, v, v + position.length / 3);
    index.forEach((i, k) => (mesh.index[t + k] = i + v));
    v += position.length / 3;
    t += index.length;
  }
  const made = await versions(mesh, atlas),
    // the vertices of the first version serve all three
    used = [...new Set(made.flatMap((i) => [...i]))].sort((a, b) => a - b),
    rank = new Uint32Array(count),
    mean = [0, 0, 0];
  used.forEach((i, k) => (rank[i] = k));
  for (const i of used) {
    const { side, rgb } = atlas[mesh.layer[i]],
      [x, y] = [mesh.uv[i * 2], 1 - mesh.uv[i * 2 + 1]].map((c) => Math.min(side - 1, Math.floor(c * side)));
    for (let c = 0; c < 3; c++) mean[c] += linear(rgb[(y * side + x) * 3 + c]) / used.length;
  }
  const shared = {
    mask: cutout ? 1 : 0,
    mean: mean.map((c) => +c.toFixed(3)),
    size: size.map((c) => +c.toFixed(4)),
    p: store(Float32Array.from(used.flatMap((i) => [...mesh.position.subarray(i * 3, i * 3 + 3)]))),
    m: store(
      Int16Array.from(used.flatMap((i) => [0, 1, 2, 3].map((c) => (c < 3 ? mesh.normal[i * 3 + c] * 32767 : 0)))),
    ),
    u: store(Uint16Array.from(used.flatMap((i) => [mesh.uv[i * 2] * 65535, mesh.uv[i * 2 + 1] * 65535]))),
    l: store(Uint8Array.from(used, (i) => mesh.layer[i])),
  };
  made.forEach((index, k) =>
    obj.push({ n: k ? `${name}~${k}` : name, ...shared, i: store(index.map((i) => rank[i])) }),
  );
  console.log(
    `${name.padEnd(32)} ${size.map((c) => c.toFixed(2)).join(' × ')} m, ${mesh.index.length / 3} triangles: ${made.map((i) => i.length / 3).join(', ')}`,
  );
}
const head = Buffer.from(JSON.stringify({ layers, obj })),
  /** @type {Buffer} */
  start = Buffer.alloc(4 + head.length + (-head.length & 3), ' ');
start.writeUInt32LE(start.length - 4);
head.copy(start, 4);
writeFileSync(out + '.bin', Buffer.concat([start, ...body]));
const url = basename(out),
  weight = (/** @type {string} */ f) => (readFileSync(f).length / 1e6).toFixed(1) + ' MB';
console.log(`
${url}.bin ${weight(out + '.bin')}, ${layers} layers of ${SIDE} pixels. In the level:
  props: { layers: ${layers}, pack: (k) => \`./${url}\${k}.bin\`, light: (k) => \`./${url}\${k}-light.bin\` },`);
