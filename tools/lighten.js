// Prepares the files of a game for the web.
//   node lighten.js scans <pack.bin> <light.bin>   the same scans at 1024 pixels, about a quarter of the weight
//   node lighten.js gzip <file.bin>…               compresses models in place, without loss: the engine expands them
// The first command needs sharp: npm install --save-dev sharp
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

/** Scan pack: header size (4 bytes), JSON header { name: [start, length] }, then the AVIF images. */
const read = (/** @type {string} */ file) => {
  const d = readFileSync(file),
    n = d.readUInt32LE(0),
    /** @type {Record<string, [number, number]>} */
    h = JSON.parse(d.subarray(4, 4 + n).toString());
  return Object.entries(h).map(([k, [a, l]]) => ({ k, image: d.subarray(4 + n + a, 4 + n + a + l) }));
};
const write = (/** @type {string} */ file, /** @type {{ k: string, image: Buffer }[]} */ images) => {
  /** @type {Record<string, [number, number]>} */
  const h = {};
  let a = 0;
  for (const { k, image } of images) {
    h[k] = [a, image.length];
    a += image.length;
  }
  const head = Buffer.from(JSON.stringify(h)),
    size = Buffer.alloc(4);
  size.writeUInt32LE(head.length);
  writeFileSync(file, Buffer.concat([size, head, ...images.map((i) => i.image)]));
};

const [action, ...files] = process.argv.slice(2);
if (action === 'scans' && files.length === 2) {
  const { default: sharp } = await import('sharp'),
    images = [];
  for (const { k, image } of read(files[0])) {
    // colour, relief, then height and cavity: the eye forgives the last one the most
    const [side, quality] = k.endsWith('h') ? [512, 58] : [1024, 60];
    images.push({
      k,
      image: await sharp(image)
        .resize({ width: side, withoutEnlargement: true })
        .avif({ quality, effort: 4, chromaSubsampling: k.endsWith('c') ? '4:2:0' : '4:4:4' })
        .toBuffer(),
    });
  }
  write(files[1], images);
} else if (action === 'gzip' && files.length) {
  for (const f of files) {
    const d = readFileSync(f),
      z = gzipSync(d, { level: 9 });
    // images and files already compressed gain nothing
    if (z.length < d.length * 0.95) writeFileSync(f, z);
  }
} else {
  console.log('node lighten.js scans <pack.bin> <light.bin>\nnode lighten.js gzip <file.bin>…');
  process.exitCode = 1;
}
