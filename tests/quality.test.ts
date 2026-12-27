import { expect, test } from 'vitest';
import type { FramePacer } from '../src/pacer';
import { Quality } from '../src/quality';
import type { Settings } from '../src/render/pipeline';

/** Plays for a while on a machine where an image costs `cost` milliseconds at full resolution. */
function play(cost: (scale: number) => number, seconds = 60, relief?: () => boolean) {
  const settings = { scale: 1, reflections: true, air: true } as Settings,
    pacer = { measures: [] as number[] },
    quality = new Quality(settings, pacer as unknown as FramePacer);
  quality.auto = true;
  if (relief) quality.relief = relief;
  for (let t = 0; t < seconds * 1000;) {
    const gpu = cost(settings.scale),
      interval = Math.max(1000 / 60, gpu);
    pacer.measures.push(gpu);
    quality.tick(interval);
    t += interval;
  }
  return { settings, quality };
}

test('a fast card keeps everything the game asked for', () => {
  const { settings, quality } = play(() => 6);
  expect(quality.step).toBe(0);
  expect(settings).toMatchObject({ scale: 1, reflections: true, air: true });
  expect(quality.latest?.smooth).toBe(true);
});

test('a slower card gives up resolution first, and play becomes smooth', () => {
  const { settings, quality } = play((scale) => 30 * scale * scale);
  expect(settings.scale).toBeLessThan(0.8);
  expect(settings.reflections).toBe(true);
  expect(quality.latest?.fps).toBeGreaterThan(55);
});

test('a card far too slow ends at the lightest step, and stays there', () => {
  const { settings, quality } = play(() => 80);
  expect(quality.step).toBe(7);
  expect(settings).toMatchObject({ reflections: false, air: false });
});

test('without automatic quality, nothing changes', () => {
  const settings = { scale: 1, reflections: true, air: true } as Settings,
    quality = new Quality(settings, { measures: [] } as unknown as FramePacer);
  for (let i = 0; i < 500; i++) quality.tick(80);
  expect(quality.step).toBe(0);
  expect(quality.latest?.smooth).toBe(false);
});

test('a card too slow for its rays gives them up, and gets its resolution back', () => {
  let rays = true;
  const { settings, quality } = play(
    (scale) => (rays ? 40 : 8) * scale * scale,
    60,
    () => rays && !(rays = false),
  );
  expect(rays).toBe(false);
  expect(settings.scale).toBe(1);
  expect(quality.step).toBe(0);
});

test('a card that holds its rays keeps them', () => {
  let rays = true;
  play(
    (scale) => 18 * scale * scale,
    60,
    () => rays && !(rays = false),
  );
  expect(rays).toBe(true);
});
