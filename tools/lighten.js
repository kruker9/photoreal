// Prepares the files of a game for the web.
//   node lighten.js scans <pack.bin> <light.bin>   the same scans at 1024 pixels, about a quarter of the weight
//   node lighten.js gzip <file.bin>…               compresses models in place, without loss: the engine expands them
// The first command needs sharp: npm install --save-dev sharp
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { readPack, writePack } from './packs.js';

const [action, ...files] = process.argv.slice(2);
if (action === 'scans' && files.length === 2) {
  const { default: sharp } = await import('sharp'),
    images = [];
  for (const { k, image } of readPack(files[0])) {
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
  writePack(files[1], images);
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
