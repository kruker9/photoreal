import { cpSync, createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ASSETS = fileURLToPath(new URL('../assets', import.meta.url));

/** @typedef {'full' | 'light' | 'progressive'} Detail */

/**
 * Vite plugin: serves the engine files (scans, character, landscape) under photoreal/ during development,
 * and copies them into the build.
 * @param {{ folder?: string, scans?: string[], character?: boolean, landscape?: boolean, textures?: Detail }} [o]
 *   scans: copy only these. `usedScans(level)` tells which ones a level needs.
 *   textures: the value given to createEngine. 'progressive', by default, copies the full scans and the light ones.
 * @returns {import('vite').Plugin}
 */
export default function photoreal({
  folder = 'photoreal',
  scans,
  character = true,
  landscape = true,
  textures = 'progressive',
} = {}) {
  let out = 'dist',
    building = false;
  const keep = (/** @type {string} */ f) =>
    (character || !f.includes('character')) &&
    (landscape || f !== 'landscape.bin') &&
    (textures !== 'full' || !f.startsWith('light/')) &&
    (textures !== 'light' || !/^scans\/|scans\.bin$/.test(f)) &&
    (!scans || !/^(scans|light)\/(?!character)/.test(f) || scans.includes(f.slice(6, -4)));
  /** @returns {string[]} */
  const list = (d = '') =>
    readdirSync(join(ASSETS, d), { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? list(d + e.name + '/') : [d + e.name],
    );
  return {
    name: 'photoreal',
    configResolved(c) {
      out = resolve(c.root, c.build.outDir);
      building = c.command === 'build';
    },
    configureServer(s) {
      s.middlewares.use((q, r, next) => {
        const m = decodeURIComponent((q.url ?? '').split('?')[0]).split(`/${folder}/`)[1],
          f = m && normalize(join(ASSETS, m));
        if (!f || !f.startsWith(ASSETS + sep) || !existsSync(f) || !statSync(f).isFile()) return next();
        r.setHeader('Content-Type', 'application/octet-stream');
        r.setHeader('Content-Length', statSync(f).size);
        createReadStream(f).pipe(r);
      });
    },
    closeBundle() {
      if (building) for (const f of list().filter(keep)) cpSync(join(ASSETS, f), join(out, folder, f));
    },
  };
}
