import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium, type Browser } from 'playwright-core';
import { preview, type PreviewServer } from 'vite';
import { afterAll, beforeAll, expect, test } from 'vitest';
import type { Engine } from '../src/engine';

/**
 * Draws the examples built by `npm run build` in Chrome, without a graphics card, and compares them with image.json:
 * the mean colour of 16 × 9 tiles. After a change of image that is wanted, look at the pictures, then rewrite the file:
 *   UPDATE=1 npm run test:image      (KEEP=<folder> also saves the pictures)
 */
const VIEWS = [
  { level: 'room', hour: 13 },
  { level: 'room', hour: 18 },
  { level: 'room', hour: 23 },
  { level: 'storeroom', hour: 17 },
  { level: 'sundial', hour: 11 },
];
const { UPDATE, KEEP, CHROME } = process.env,
  FILE = new URL('image.json', import.meta.url),
  expected: Record<string, number[]> = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
let server: PreviewServer, browser: Browser;

beforeAll(async () => {
  server = await preview({ build: { outDir: 'dist' }, preview: { host: '127.0.0.1', port: 4186 } });
  browser = await chromium.launch({
    ...(CHROME ? { executablePath: CHROME } : { channel: 'chrome' }),
    timeout: 80_000,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
}, 90_000);
afterAll(async () => {
  await browser?.close();
  await server?.close();
  if (UPDATE) writeFileSync(FILE, JSON.stringify(expected).replaceAll('],', '],\n') + '\n');
});

test.for(VIEWS)('$level at $hour:00', { timeout: 240_000 }, async ({ level, hour }) => {
  const page = await browser.newPage({ viewport: { width: 320, height: 180 } }),
    errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && errors.push(m.text()));
  // the same grain and the same dust every time
  await page.addInitScript(() => {
    let a = 1;
    Math.random = () => (a = (a * 48271) % 2147483647) / 2147483647;
  });
  await page.goto(`http://127.0.0.1:4186/${level}/?test`);
  await page.waitForFunction(() => 'engine' in window, null, { timeout: 200_000 });
  const { tiles, png } = await page.evaluate((hour) => {
    const { engine } = window as unknown as { engine: Engine };
    engine.hour = hour;
    engine.player.place(engine.level.spawn);
    engine.player.update(0.0005, engine.camera);
    engine.r.setSize(320, 180, false);
    engine.cutCamera();
    for (let i = 0; i < 12; i++) engine.render(1 / 60, 320, 180);
    const image = document.querySelector('canvas')!,
      copy = document.createElement('canvas'),
      c = copy.getContext('2d')!;
    copy.width = 320;
    copy.height = 180;
    c.drawImage(image, 0, 0);
    // averaged here: the way a browser shrinks an image changes from one machine to another
    const { data } = c.getImageData(0, 0, 320, 180),
      tiles = new Array<number>(16 * 9 * 3).fill(0);
    data.forEach((v, i) => {
      const x = (i >> 2) % 320,
        y = Math.floor(i / 1280);
      if (i % 4 < 3) tiles[(Math.floor(y / 20) * 16 + Math.floor(x / 20)) * 3 + (i % 4)] += v / 400;
    });
    return { tiles: tiles.map(Math.round), png: image.toDataURL('image/png') };
  }, hour);
  await page.close();
  const name = `${level} ${hour}:00`;
  if (KEEP) writeFileSync(`${KEEP}/${level}-${hour}.png`, Buffer.from(png.split(',')[1], 'base64'));
  expect(errors).toEqual([]);
  if (UPDATE) expected[name] = tiles;
  expect(expected[name], 'no reference: run again with UPDATE=1').toBeDefined();
  const gaps = tiles.map((v, i) => Math.abs(v - expected[name][i]));
  expect(gaps.reduce((s, v) => s + v) / gaps.length, 'mean gap, in levels out of 255').toBeLessThan(1);
  expect(Math.max(...gaps), 'largest gap').toBeLessThan(8);
});
