import { expect, test } from 'vitest';
import { Celestial } from '../src/render/celestial';

const HOURS = Array.from({ length: 96 }, (_, i) => i / 4);

test('the sun peaks at 13:00, at the height given by latitude and season', () => {
  const summer = new Celestial({ latitude: 48, declination: 20 }),
    winter = new Celestial({ latitude: 48, declination: -23.4 });
  expect(summer.elevation(13)).toBeCloseTo(90 - 48 + 20, 5);
  expect(winter.elevation(13)).toBeCloseTo(90 - 48 - 23.4, 5);
  for (const h of HOURS) expect(summer.elevation(h)).toBeLessThanOrEqual(summer.elevation(13));
  expect(summer.elevation(1)).toBeLessThan(0);
});

test('sun and moon are directions, and glide without a jump', () => {
  const sky = new Celestial();
  for (const h of HOURS) {
    expect(Math.hypot(...sky.sun(h))).toBeCloseTo(1, 6);
    expect(Math.hypot(...sky.moon(h))).toBeCloseTo(1, 6);
    // a quarter of an hour turns the sun by 3.75 degrees at most
    const [a, b] = [sky.sun(h), sky.sun(h + 0.25)];
    expect(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]).toBeGreaterThan(Math.cos((3.8 * Math.PI) / 180));
  }
});

test('bearing turns the whole path of the sun', () => {
  const [x, , z] = new Celestial({ bearing: 0 }).sun(13),
    [tx, , tz] = new Celestial({ bearing: 90 }).sun(13);
  expect(x).toBeCloseTo(0, 6);
  expect(z).toBeGreaterThan(0);
  expect(tx).toBeCloseTo(-z, 6);
  expect(tz).toBeCloseTo(0, 6);
});
