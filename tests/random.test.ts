import { expect, test } from 'vitest';
import { rng, vnoise } from '../src/geometry/random';

const draw = (seed: number, n: number) => {
  const next = rng(seed);
  return Array.from({ length: n }, next);
};

test('a seed always gives the same draws, whatever the version', () => {
  // a level built from a seed must not move when the engine is updated
  expect(draw(1, 3).map((v) => +v.toFixed(6))).toEqual([0.627074, 0.002736, 0.527447]);
  expect(draw(7, 50)).toEqual(draw(7, 50));
  expect(draw(7, 5)).not.toEqual(draw(8, 5));
});

test('draws cover 0 to 1 evenly', () => {
  const a = draw(42, 20000);
  expect(Math.min(...a)).toBeGreaterThanOrEqual(0);
  expect(Math.max(...a)).toBeLessThan(1);
  expect(a.reduce((s, v) => s + v) / a.length).toBeCloseTo(0.5, 1);
});

test('the noise is continuous and stays between -1 and 1', () => {
  for (let i = 0; i < 500; i++) {
    const x = i * 0.137 - 30,
      v = vnoise(x, x * 0.7, -x, 3);
    expect(Math.abs(v)).toBeLessThanOrEqual(1);
    expect(Math.abs(vnoise(x + 1e-4, x * 0.7, -x, 3) - v)).toBeLessThan(0.001);
  }
});
