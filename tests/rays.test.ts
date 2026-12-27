import { existsSync } from 'node:fs';
import type { ElectronApplication, Page } from 'playwright-core';
import { afterAll, beforeAll, expect, test } from 'vitest';
import type { Engine } from '../src/engine';
import { openExamples, RTX } from './window';

/**
 * The light found by rays, in the desktop application. Needs the native program (`npm run native`) and a Vulkan driver
 * able to trace rays: without a graphics card, the one of Mesa draws on the processor (mesa-vulkan-drivers).
 */
let app: ElectronApplication, page: Page, errors: string[];
beforeAll(async () => {
  if (!existsSync(RTX)) throw new Error('the native program is missing: npm run native');
  ({ app, page, errors } = await openExamples({ PHOTOREAL_RTX: RTX, PHOTOREAL_RTX_SOFTWARE: '1' }));
  await page.goto('app://game/storeroom/?test');
  await page.waitForFunction(() => 'engine' in window, null, { timeout: 80_000 });
}, 180_000);
afterAll(() => app?.close());

test('the rays give the room as much light as the probes, and more of its corners', { timeout: 100_000 }, async () => {
  const { failed, received, probes, rays } = await page.evaluate(async () => {
    const { engine } = window as unknown as { engine: Engine },
      { rtx } = engine,
      /** Mean brightness of a part of the image, in shares of its width and height. */
      bright = (x0: number, y0: number, x1: number, y1: number) => {
        const copy = document.createElement('canvas'),
          c = copy.getContext('2d')!;
        copy.width = 320;
        copy.height = 180;
        c.drawImage(document.querySelector('canvas')!, 0, 0);
        const { data } = c.getImageData(x0 * 320, y0 * 180, (x1 - x0) * 320, (y1 - y0) * 180);
        return data.reduce((s, v, i) => s + (i % 4 < 3 ? v : 0), 0) / ((data.length * 3) / 4);
      },
      look = () => {
        for (let i = 0; i < 6; i++) engine.render(1 / 60, 320, 180);
        return { all: bright(0, 0, 1, 1), underTable: bright(0.46, 0.57, 0.58, 0.65) };
      };
    engine.r.setSize(320, 180, false);
    engine.player.place(engine.level.spawn);
    engine.player.update(0.0005, engine.camera);
    engine.cutCamera();
    engine.rtx = null;
    const probes = look();
    engine.rtx = rtx;
    for (let i = 0; i < 40 && rtx && !rtx.failed; i++) await rtx.update(engine.camera, 320, 180, 1);
    engine.cutCamera();
    return { failed: rtx ? rtx.failed : 'not there', received: rtx?.received, probes, rays: look() };
  });
  expect(failed).toBeNull();
  expect(received).toBeGreaterThan(30);
  expect(rays.all / probes.all).toBeGreaterThan(0.8);
  expect(rays.all / probes.all).toBeLessThan(1.1);
  expect(rays.underTable / rays.all).toBeLessThan((probes.underTable / probes.all) * 0.95);
  expect(errors).toEqual([]);
});

test(
  'the lamp on the bench lights a part of the room, and leaves the rest in the shade',
  { timeout: 60_000 },
  async () => {
    const { lit, shaded } = await page.evaluate(async () => {
      const { engine } = window as unknown as { engine: Engine },
        rtx = engine.rtx!;
      engine.hour = 23;
      engine.relight();
      engine.render(1 / 60, 320, 180);
      await rtx.latest;
      for (let i = 0; i < 10; i++) await rtx.update(engine.camera, 320, 180, 1);
      // share of the lamps that reaches each pixel, as the materials read it: see RAY_LIGHT
      const { data } = (rtx as unknown as { texture: { image: { data: Uint32Array } } }).texture.image,
        seen = Array.from({ length: data.length / 4 }, (_, i) => i * 4)
          .filter((i) => data[i + 1])
          .map((i) => (data[i + 3] >> 16) & 255);
      return {
        lit: seen.filter((v) => v > 215).length / seen.length,
        shaded: seen.filter((v) => v < 40).length / seen.length,
      };
    });
    expect(lit).toBeGreaterThan(0.1);
    expect(shaded).toBeGreaterThan(0.1);
    expect(errors).toEqual([]);
  },
);

test('the game goes on when the program stops', { timeout: 60_000 }, async () => {
  const failed = await page.evaluate(async () => {
    const { engine } = window as unknown as { engine: Engine },
      { rtx } = engine;
    (rtx as unknown as { link: { close(): void } }).link.close();
    for (let i = 0; i < 50 && !rtx!.failed; i++) await new Promise((ok) => setTimeout(ok, 100));
    engine.render(1 / 60, 320, 180);
    return rtx!.failed;
  });
  expect(failed).toMatch(/stopped/);
  expect(errors).toEqual([]);
});
