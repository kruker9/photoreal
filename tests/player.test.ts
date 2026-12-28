import { PerspectiveCamera } from 'three';
import { expect, test } from 'vitest';
import type { Box, Ladder } from '../src/level';
import { Player, type StepEvent } from '../src/player/player';

const FRAME = 1 / 60;
/** A player on a flat floor, facing -z. */
function start(boxes: Box[] = [], ladders: Ladder[] = [], wadeDepth = () => 0) {
  const player = new Player(boxes, { floor: () => 0, ladders, wadeDepth }),
    camera = new PerspectiveCamera(),
    steps: StepEvent[] = [];
  player.onStep = (e) => steps.push(e);
  return {
    player,
    camera,
    steps,
    /** Holds these keys for that long, in seconds. */
    hold(seconds: number, ...keys: string[]) {
      player.keys = new Set(keys);
      for (let i = 0; i < Math.round(seconds / FRAME); i++) player.update(FRAME, camera);
    },
  };
}
const box = (min: Box['min'], max: Box['max']): Box => ({ min, max });

test('walks at 2.15 m/s, runs at 4.5, slower crouched or in deep water', () => {
  const speed = (keys: string[], depth = 0) => {
    const { player, hold } = start([], [], () => depth);
    hold(1, ...keys);
    const from = player.pos.z;
    hold(1, ...keys);
    return from - player.pos.z;
  };
  expect(speed(['KeyW'])).toBeCloseTo(2.15, 2);
  expect(speed(['KeyW', 'ShiftLeft'])).toBeCloseTo(4.5, 2);
  expect(speed(['KeyW', 'KeyC'])).toBeCloseTo(1.075, 1);
  expect(speed(['KeyW'], 1)).toBeCloseTo(1.075, 2);
});

test('a wall stops the player, and does not hold a player who slides along it', () => {
  const { player, hold } = start([box([-20, 0, -3], [20, 3, -2])]);
  hold(3, 'KeyW');
  expect(player.pos.z).toBeCloseTo(-2 + 0.27, 3);
  hold(2, 'KeyW', 'KeyD');
  expect(player.pos.z).toBeCloseTo(-2 + 0.27, 3);
  expect(player.pos.x).toBeGreaterThan(2.5);
});

test('climbs a step of 40 cm, not one of 45', () => {
  const climb = (height: number) => {
    const { player, hold } = start([box([-1, 0, -6], [1, height, -2])]);
    hold(2, 'KeyW');
    return player.pos;
  };
  expect(climb(0.4).y).toBeCloseTo(0.4, 3);
  expect(climb(0.45).y).toBe(0);
  expect(climb(0.45).z).toBeGreaterThan(-2);
});

test('a jump rises to 75 cm, then lands with the sound of the fall', () => {
  const { player, hold, steps } = start();
  hold(FRAME, 'Space');
  let top = 0;
  for (let i = 0; i < 60; i++) {
    hold(FRAME);
    top = Math.max(top, player.pos.y);
  }
  expect(top).toBeGreaterThan(0.7);
  expect(top).toBeLessThan(0.8);
  expect(player.grounded).toBe(true);
  expect(steps.filter((s) => s.land > 0)).toHaveLength(1);
});

test('a ladder leads to its landing', () => {
  const { player, hold } = start([box([-2, 0, -8], [2, 3, -1])], [{ position: [0, -1], facing: [0, -1], top: 3 }]);
  hold(4, 'KeyW');
  expect(player.pos.y).toBeCloseTo(3, 2);
  expect(player.pos.z).toBeLessThan(-1.2);
});

test('a door in the way blocks, then lets through once moved', () => {
  const { player, hold } = start();
  player.mob = [box([-1, 0, -2.1], [1, 2, -2])];
  hold(2, 'KeyW');
  expect(player.pos.z).toBeGreaterThan(-2);
  player.mob = [];
  hold(2, 'KeyW');
  expect(player.pos.z).toBeLessThan(-4);
});

test('the thing within reach is the closest one ahead', () => {
  const { player } = start();
  expect(
    player.within([
      [0, 1, -1.5],
      [0, 1, -1.2],
      [0, 1, 1.2],
    ]),
  ).toBe(1);
  expect(
    player.within([
      [0, 1, 1.2],
      [0, 1, -5],
    ]),
  ).toBe(-1);
});

test('the hand follows the steps: a little while walking, more while running, and lags behind the head', () => {
  const { player, steps, hold } = start(),
    /** Extent of the movement of the hand, in degrees: yaw, then pitch. */
    extent = (seconds: number, ...keys: string[]) => {
      hold(1.5, ...keys);
      const seen: [number, number][] = [];
      for (let i = 0; i < seconds * 60; i++) {
        hold(FRAME, ...keys);
        seen.push([player.hand.x, player.hand.y]);
      }
      return [0, 1].map(
        (k) => ((Math.max(...seen.map((s) => s[k])) - Math.min(...seen.map((s) => s[k]))) * 180) / Math.PI,
      );
    },
    still = extent(4),
    walk = extent(4, 'KeyW');
  steps.length = 0;
  const run = extent(4, 'KeyW', 'ShiftLeft');
  for (const k of [0, 1]) {
    expect(still[k]).toBeLessThan(0.35);
    expect(walk[k]).toBeGreaterThan(0.6);
    expect(walk[k]).toBeLessThan(1.6);
    expect(run[k]).toBeGreaterThan(2);
    expect(run[k]).toBeLessThan(4.5);
  }
  // about 180 steps a minute
  expect(steps.length / 5.5).toBeGreaterThan(2.7);
  expect(steps.length / 5.5).toBeLessThan(3.2);
  // a turn to the left leaves the hand on the right
  hold(1);
  player.look(-400, 0);
  hold(0.08);
  expect(player.hand.x).toBeLessThan(-0.05);
  hold(1);
  expect(Math.abs(player.hand.x)).toBeLessThan(0.006);
});
