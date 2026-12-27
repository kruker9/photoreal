import { Builder, createEngine, type Level, loadPieces, Stock } from 'photoreal-engine';

// a brick storeroom of 5 × 6 m with one window on the west, in metres
const B = new Builder();
B.box('floor', [-2.5, -0.2, -3], [2.5, 0, 3]);
B.box('ceiling', [-2.8, 2.9, -3.3], [2.8, 3.1, 3.3]);
B.box('wall', [-2.8, 0, -3.3], [2.8, 2.9, -3], { solid: true });
B.box('wall', [-2.8, 0, 3], [2.8, 2.9, 3.3], { solid: true });
B.box('wall', [2.5, 0, -3], [2.8, 2.9, 3], { solid: true });
// the window wall: below, above and on both sides of the opening
B.box('wall', [-2.8, 0, -3], [-2.5, 1, 3], { solid: true });
B.box('wall', [-2.8, 2.3, -3], [-2.5, 2.9, 3]);
B.box('wall', [-2.8, 1, -3], [-2.5, 2.3, -1.3]);
B.box('wall', [-2.8, 1, 0.3], [-2.5, 2.3, 3]);
for (const z of [-1.27, -0.5, 0.27]) B.box('frame', [-2.68, 1, z - 0.03], [-2.62, 2.3, z + 0.03]);
for (const y of [1.02, 1.65, 2.28]) B.box('frame', [-2.68, y - 0.02, -1.3], [-2.62, y + 0.02, 0.3]);
// a workbench against the far wall
for (const [i, z] of [-2.93, -2.71, -2.49].entries())
  B.box('bench', [-0.7 - i * 0.02, 0.82, z], [1.5 + i * 0.015, 0.86, z + 0.21], { bevel: 0.004, solid: true });
for (const x of [-0.6, 1.35])
  for (const z of [-2.84, -2.32]) B.beam('bench', [x, 0, z], [x, 0.82, z], 0.08, 0.08, { bevel: 0.004 });

/**
 * The objects come from `node tools/objects.js <models> examples/public/storeroom/objects`. put() lowers each one until
 * it touches the floor given: name, x, floor, z, turn. d is the dust, from 0 to 1.
 */
const stock = new Stock(await loadPieces('./objects.bin'), B.collide),
  bench = 0.86;
stock.put('vintage_radio_transceiver', 0.95, bench, -2.62, -0.25, { d: 0.45 });
stock.put('can_rusted', 0.28, bench, -2.5, 1.1);
stock.put('Lantern_01', -0.25, bench, -2.55, 0.6, { d: 0.2 });
stock.put('painted_wooden_chair_01', -0.35, 0, -1.75, 2.75, { d: 0.35 });
stock.put('wooden_crate_02', 1.95, 0, -0.75, 1.62, { d: 0.5 });
const lid = stock.put('cardboard_box_01', 2.02, 0, 0.55, 0.2, { d: 0.4 });
stock.put('can_rusted', 1.95, lid, 0.5, 2.4);
stock.put('metal_jerrycan_green', 1.62, 0, -2.2, 0.5, { d: 0.5 });
stock.put('wooden_bucket_02', -1.75, 0, -2.3, 0.8, { d: 0.6 });
stock.put('wooden_ladder', -2.05, 0, 1.6, 1.571, { d: 0.6 });

const level: Level = {
  name: 'Storeroom',
  spawn: { position: [0.9, 0, 2.2], yaw: 0.12, pitch: -0.12 },
  hour: 17.6,
  sun: { bearing: 0 },
  world: { geos: B.build(), instances: stock.build(), collisions: B.colliders },
  materials: {
    floor: { recipe: 'concrete_floor', albedo: [0.16, 0.13, 0.1] },
    ceiling: { recipe: 'concrete', albedo: [0.34, 0.3, 0.23] },
    wall: { recipe: 'peeling_wall', albedo: [0.33, 0.28, 0.2] },
    bench: { recipe: 'wood', layer: 'brown_planks', albedo: [0.2, 0.15, 0.11] },
    frame: { recipe: 'painted_wood', albedo: [0.3, 0.3, 0.26] },
    // the material of scanned objects
    prop: { recipe: 'prop' },
  },
  props: { layers: 3, pack: (k) => `./objects${k}.bin`, light: (k) => `./objects${k}-light.bin` },
  lamps: [{ position: [-0.25, bench + 0.12, -2.55], color: [2.4, 1.1, 0.4], range: 5, lit: 'dusk' }],
  probes: { min: [-3.25, 0.2, -3.75], cell: 0.45, n: [15, 7, 18] },
  shadow: { min: [-3.5, -0.5, -4], max: [3.5, 3.4, 4] },
  rooms: [{ min: [-2.5, 0, -3], max: [2.5, 2.9, 3] }],
  reflectionProbe: [0, 1.6, 0],
  floor: () => 0,
  look: { outdoorExposure: 0.16 }, // the eye is indoors: the window would burn without it
};

const test = location.search === '?test';
const engine = await createEngine(level, {
  canvas: document.querySelector('canvas')!,
  assets: '../photoreal/',
  // pictures without a graphics card: few rays, and no clock
  ...(test && { test, lighting: 'realtime', rays: 48 }),
});
if (test) Object.assign(window, { engine });
else engine.start();
document.body.onclick = () => engine.controls.enter();
