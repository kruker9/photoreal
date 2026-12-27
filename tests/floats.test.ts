import { expect, test } from 'vitest';
import { Buoyancy } from '../src/floats';
import type { Floating } from '../src/level';

const ball: Floating = {
    part: 'ball',
    x: 0,
    z: 0,
    angle: 0,
    radius: 0.2,
    height: 0,
    draught: 0.1,
    mass: 0.5,
    sway: [0, 0],
  },
  nobody = { x: 0, z: 0, vx: 0, vz: 0, inWater: false };
/** A square pond of 4 m. */
const banks = (p: { x: number; z: number }, radius: number) => {
  const { x, z } = p,
    edge = 2 - radius;
  p.x = Math.max(-edge, Math.min(edge, x));
  p.z = Math.max(-edge, Math.min(edge, z));
  return p.x !== x || p.z !== z;
};
const pond = (parts: Floating[], knock = () => {}) => new Buoyancy({ parts, banks }, 0, () => {}, knock);

test('what floats never leaves the water, even pushed around for a minute', () => {
  const water = pond([ball, { ...ball, x: 1 }, { ...ball, x: -1, radius: 0.3, axis: 0.5, mass: 5 }]);
  for (let i = 0; i < 3600; i++) {
    const t = i / 60;
    water.update(1 / 60, t, {
      x: Math.cos(t),
      z: Math.sin(t),
      vx: -2 * Math.sin(t),
      vz: 2 * Math.cos(t),
      inWater: true,
    });
  }
  for (const b of water.bodies) {
    expect(Math.abs(b.x)).toBeLessThanOrEqual(2);
    expect(Math.abs(b.z)).toBeLessThanOrEqual(2);
  }
});

test('two things that meet part, and say so', () => {
  let knocks = 0;
  const water = pond([ball, { ...ball, x: 1 }], () => knocks++);
  water.bodies[0].vx = 2;
  for (let i = 0; i < 120; i++) water.update(1 / 60, i / 60, nobody);
  const [a, b] = water.bodies;
  expect(knocks).toBeGreaterThan(0);
  expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThanOrEqual(0.4 - 1e-6);
});

test('a mooring holds', () => {
  const water = pond([{ ...ball, mooring: [0, 0, 0.5] }]);
  water.bodies[0].vx = 3;
  for (let i = 0; i < 600; i++) water.update(1 / 60, i / 60, nobody);
  expect(Math.hypot(water.bodies[0].x, water.bodies[0].z)).toBeLessThan(0.7);
});
