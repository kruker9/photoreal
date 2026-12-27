import { Vector3 } from 'three';
import { expect, test } from 'vitest';
import { Builder } from '../src/geometry/builder';

test('a solid box is drawn and stops the player; a plain one is only drawn', () => {
  const B = new Builder();
  B.box('wall', [0, 0, 0], [4, 3, 0.2], { solid: true });
  B.box('shelf', [1, 1, 0.2], [2, 1.05, 0.5]);
  expect(B.colliders).toEqual([{ min: [0, 0, 0], max: [4, 3, 0.2] }]);
  const geos = B.build();
  expect([...geos.keys()]).toEqual(['wall', 'shelf']);
  const { min, max } = geos.get('wall')!.boundingBox!;
  expect(min.distanceTo(new Vector3(0, 0, 0))).toBeLessThan(1e-5);
  expect(max.distanceTo(new Vector3(4, 3, 0.2))).toBeLessThan(1e-5);
});

test('texture coordinates are in metres, so a scan keeps its size on any wall', () => {
  const B = new Builder();
  B.box('wall', [0, 0, 0], [4, 3, 0.2]);
  const g = B.build().get('wall')!,
    { position: p, normal: n, uv } = g.attributes;
  for (let i = 0; i < p.count; i += 3) {
    if (Math.abs(n.getZ(i)) < 0.9) continue;
    const metres = Math.hypot(p.getX(i + 1) - p.getX(i), p.getY(i + 1) - p.getY(i)),
      texture = Math.hypot(uv.getX(i + 1) - uv.getX(i), uv.getY(i + 1) - uv.getY(i));
    expect(texture).toBeCloseTo(metres, 4);
  }
});

test('every face looks outwards', () => {
  const B = new Builder();
  B.box('crate', [-1, -1, -1], [1, 1, 1], { bevel: 0.02 });
  const { position: p, normal: n } = B.build().get('crate')!.attributes;
  for (let i = 0; i < p.count; i++)
    expect(p.getX(i) * n.getX(i) + p.getY(i) * n.getY(i) + p.getZ(i) * n.getZ(i)).toBeGreaterThan(0);
});
