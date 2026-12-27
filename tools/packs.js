// Packs of images: scans of surfaces and of objects.
import { readFileSync, writeFileSync } from 'node:fs';

/** Scan pack: header size (4 bytes), JSON header { name: [start, length] }, then the AVIF images. */
export const readPack = (/** @type {string} */ file) => {
  const d = readFileSync(file),
    n = d.readUInt32LE(0),
    /** @type {Record<string, [number, number]>} */
    h = JSON.parse(d.subarray(4, 4 + n).toString());
  return Object.entries(h).map(([k, [a, l]]) => ({ k, image: d.subarray(4 + n + a, 4 + n + a + l) }));
};
export const writePack = (/** @type {string} */ file, /** @type {{ k: string, image: Buffer }[]} */ images) => {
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
