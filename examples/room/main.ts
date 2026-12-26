import { Builder, createEngine, type Level } from 'photoreal-engine';

// a 6 × 8 m room with one window, in metres
const B = new Builder();
B.box('floor', [-3, -0.2, -4], [3, 0, 4]);
B.box('ceiling', [-3.3, 3, -4.3], [3.3, 3.2, 4.3]);
B.box('wall', [-3.3, 0, -4.3], [3.3, 3, -4], { solid: true });
B.box('wall', [-3.3, 0, 4], [3.3, 3, 4.3], { solid: true });
B.box('wall', [3, 0, -4], [3.3, 3, 4], { solid: true });
// the window wall: below, above and on both sides of the opening
B.box('wall', [-3.3, 0, -4], [-3, 0.9, 4], { solid: true });
B.box('wall', [-3.3, 2.4, -4], [-3, 3, 4]);
B.box('wall', [-3.3, 0.9, -4], [-3, 2.4, -1.2]);
B.box('wall', [-3.3, 0.9, 1.2], [-3, 2.4, 4]);
B.box('table', [0.4, 0.7, -2.4], [1.9, 0.75, -1.5], { bevel: 0.006, solid: true });
for (const [x, z] of [
  [0.5, -2.3],
  [1.8, -2.3],
  [0.5, -1.6],
  [1.8, -1.6],
])
  B.box('table', [x - 0.03, 0, z - 0.03], [x + 0.03, 0.7, z + 0.03]);

const level: Level = {
  name: 'Room',
  spawn: { position: [1.8, 0, 3], yaw: 0.45, pitch: -0.05 },
  hour: 18,
  sun: { bearing: 0 },
  world: { geos: B.build(), collisions: B.colliders },
  materials: {
    floor: { recipe: 'concrete_floor', albedo: [0.16, 0.13, 0.1] },
    ceiling: { recipe: 'concrete', albedo: [0.34, 0.3, 0.23] },
    wall: { recipe: 'peeling_wall', albedo: [0.33, 0.28, 0.2] },
    table: { recipe: 'wood', layer: 'brown_planks', albedo: [0.2, 0.15, 0.11] },
  },
  // indirect light is computed in this volume, here one probe every 50 cm
  probes: { min: [-3.75, 0.25, -4.75], cell: 0.5, n: [16, 7, 20] },
  shadow: { min: [-4, -0.5, -5], max: [4, 3.5, 5] },
  rooms: [{ min: [-3, 0, -4], max: [3, 3, 4] }],
  reflectionProbe: [0, 1.6, 0],
  floor: () => 0,
};

const engine = await createEngine(level, {
  canvas: document.querySelector('canvas')!,
  assets: '../photoreal/',
  test: location.search === '?test',
});
if (location.search === '?test') Object.assign(window, { engine });
else engine.start();
document.body.onclick = () => engine.controls.enter();
