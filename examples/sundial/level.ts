import * as T from 'three';
import {
  Builder,
  Celestial,
  loadLandscape,
  smooth,
  type Box,
  type Level,
  type Material,
  type Recipe,
  type Toolkit,
  type V3,
} from 'photoreal-engine';

// Metres. x: width, y: up, z: from the back of the room (-) to the courtyard (+).
const ROOM = { x: 5, z: 6, h: 5.4, wall: 0.5, slab: 0.55 },
  COURT = { z: 18, h: 3.6 },
  OCULUS = { x: -1.6, z: -0.6, r: 0.75 },
  DOOR = { w: 2.7, h: 3.6 },
  POOL = { x: 2.6, z0: 8.6, z1: 15.6, water: -0.12, bottom: -0.75 },
  SPHERE = { r: 0.5, y: 0.95 };

/** The hour to find: the one when the sun coming through the oculus lands on the sphere. */
const ANSWER = 15;
const SUN = { bearing: 60, latitude: 44, declination: 14 };
const celestial = new Celestial(SUN);

/** Where the sunbeam crosses the height of the sphere at a given hour. */
function beam(hour: number) {
  const d = celestial.sun(hour),
    t = (ROOM.h - SPHERE.y) / Math.max(d[1], 0.05);
  return new T.Vector2(OCULUS.x - d[0] * t, OCULUS.z - d[2] * t);
}
const TARGET = beam(ANSWER);

/** Fair-faced concrete: 1.8 × 0.9 m formwork panels, thin joints, four tie holes per panel. */
const fairConcrete: Recipe = {
  surface: /* glsl */ `
  frame(vUv);
  vec3 k = abs(gN);
  vec2 p = k.y > .6 ? vW.xz : k.x > .6 ? vW.zy : vW.xy;
  vec2 size = vec2(1.8, .9), id = floor(p / size), q = p - id * size, e = min(q, size - q);
  float px = max(length(fwidth(p)), 1e-4), panel = h42(id + floor(k.xy * 3.)).x;
  // clouds left by the pour, darker towards the bottom of each panel
  float cloud = nz(p * .11 + panel).g * .6 + nz(p * .37 + panel * 3.).r * .4;
  setTex(S_grey_plaster, p * .4 + panel, a, b);
  vec3 c = vec3(.50, .485, .46) * (.84 + .32 * cloud) * (.95 + .1 * panel);
  c *= mix(1., lum(a.rgb) / .42, .22) * (1. - .07 * smoothstep(.5, 0., q.y));
  float joint = smoothstep(.003 + px, .001, min(e.x, e.y)) * min(1., .005 / px); // thinner than a pixel: fades, never widens
  vec2 h = vec2(abs(q.x - .9) - .45, abs(q.y - .45) - .225);
  float d = length(h), hole = smoothstep(.0145 + px * .5, .0135 - px * .5, d);
  float lip = smoothstep(.03, .0145, d) * (1. - hole);
  // a few bubbles trapped against the formwork
  float bubble = smoothstep(.80, .84, nz(p * 2.3).a) * smoothstep(.55, .7, nz(p * .6).b) * smoothstep(.004, .001, px);
  s.alb = c * vC * (1. - .55 * joint) * (1. - .8 * hole) * (1. - .06 * lip) * (1. - .4 * bubble);
  s.ro = mix(.72, .85, max(hole, joint)) - .08 * cloud;
  s.n = tn(b.xy * .10 - normalize(h + 1e-5) * lip * .12);
  s.ao = 1. - .6 * hole;
`,
};
/** Honed stone floor: 1.2 m slabs with hairline joints. */
const honedStone: Recipe = {
  surface: /* glsl */ `
  frame(vUv);
  vec2 id = floor(vW.xz / 1.2), q = fract(vW.xz / 1.2), e = min(q, 1. - q) * 1.2;
  vec4 h = h42(id);
  float px = max(length(fwidth(vW.xz)), 1e-4), joint = smoothstep(.002 + px, .001, min(e.x, e.y)) * min(1., .004 / px);
  setTex(S_grey_plaster, vW.xz * .35 + h.xy, a, b);
  float vein = nz(vW.xz * .23 + h.zw).g;
  s.alb = vec3(.36, .345, .32) * vC * mix(1., lum(a.rgb) / .42, .35) * (.86 + .28 * vein) * (.93 + .14 * h.z) * (1. - .7 * joint);
  s.ro = mix(.2 + .14 * vein, .8, joint);
  s.n = tn(b.xy * .035);
`,
};
/** Hand-polished bronze with a slightly darker patina. */
const bronze: Recipe = {
  surface: /* glsl */ `
  float g = nz(vW.xz * .7 + vW.y).g * .6 + nz(vW.zy * 1.9).a * .4;
  s.alb = mix(vec3(.80, .52, .27), vec3(.52, .33, .17), smoothstep(.45, .75, g));
  s.me = 1.;
  s.ro = .16 + .22 * smoothstep(.4, .8, g);
`,
};
const materials: Record<string, Material> = {
  concrete: { recipe: 'fairConcrete', albedo: [0.47, 0.455, 0.43] },
  floor: { recipe: 'honedStone', albedo: [0.34, 0.325, 0.3] },
  basin: { recipe: 'honedStone', albedo: [0.14, 0.16, 0.15] },
  bench: { recipe: 'wood', layer: 'brown_planks', albedo: [0.2, 0.15, 0.11] },
  bronze: { recipe: 'bronze', albedo: [0.4, 0.27, 0.14] },
  steel: { recipe: 'rusty_pipe', albedo: [0.28, 0.16, 0.09] },
};

function build() {
  const B = new Builder(),
    { x, z, h, wall: w, slab } = ROOM,
    wall = (min: V3, max: V3) => B.box('concrete', min, max, { bevel: 0.008, solid: true }),
    floor = (x0: number, z0: number, x1: number, z1: number) => B.box('floor', [x0, -0.2, z0], [x1, 0, z1]);

  // the room
  wall([-x - w, -0.2, -z - w], [x + w, h, -z]);
  wall([-x - w, -0.2, -z], [-x, h, z]);
  wall([x, -0.2, -z], [x + w, h, z]);
  wall([-x - w, -0.2, z], [-DOOR.w / 2, h, z + w]);
  wall([DOOR.w / 2, -0.2, z], [x + w, h, z + w]);
  wall([-DOOR.w / 2, DOOR.h, z], [DOOR.w / 2, h, z + w]);

  // its ceiling, pierced by the oculus
  const roof = new T.Shape(
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([i, j]) => new T.Vector2(i * (x + w), j * (z + w))),
  );
  roof.holes.push(new T.Path().absarc(OCULUS.x, OCULUS.z, OCULUS.r, 0, Math.PI * 2, true));
  const ceiling = new T.ExtrudeGeometry(roof, { depth: slab, bevelEnabled: false, curveSegments: 96 });
  B.add('concrete', smooth(ceiling.rotateX(Math.PI / 2).translate(0, h + slab, 0)));

  // floors, the courtyard and its pool
  const { x: px, z0, z1, bottom } = POOL,
    basin = (min: V3, max: V3) => B.box('basin', min, max, { c: [0.42, 0.5, 0.48] });
  floor(-x, -z, x, z0);
  floor(-x, z0, -px, z1);
  floor(px, z0, x, z1);
  floor(-x, z1, x, COURT.z);
  basin([-px - 0.2, bottom - 0.2, z0 - 0.2], [px + 0.2, bottom, z1 + 0.2]);
  basin([-px - 0.2, bottom, z0 - 0.2], [-px, -0.2, z1 + 0.2]);
  basin([px, bottom, z0 - 0.2], [px + 0.2, -0.2, z1 + 0.2]);
  basin([-px, bottom, z0 - 0.2], [px, -0.2, z0]);
  basin([-px, bottom, z1], [px, -0.2, z1 + 0.2]);
  wall([-x - w, -0.2, z + w], [-x, COURT.h, COURT.z]);
  wall([x, -0.2, z + w], [x + w, COURT.h, COURT.z]);
  wall([-x - w, -0.2, COURT.z], [x + w, COURT.h, COURT.z + w]);

  // a bench, the bronze sphere on its plinth, three steel blades in the water
  for (const k of [-3.2, -1.2]) B.box('concrete', [-4.2, 0, k - 0.12], [-3.8, 0.4, k + 0.12], { bevel: 0.008 });
  for (let i = 0; i < 4; i++) {
    const a = -4.28 + i * 0.145;
    B.box('bench', [a, 0.4, -3.9], [a + 0.13, 0.45, -0.5], { bevel: 0.006 });
  }
  B.collide([-4.3, 0, -3.9], [-3.7, 0.45, -0.5]);
  wall([TARGET.x - 0.42, 0, TARGET.y - 0.42], [TARGET.x + 0.42, SPHERE.y - SPHERE.r + 0.02, TARGET.y + 0.42]);
  B.add('bronze', new T.SphereGeometry(SPHERE.r, 128, 64), {
    m: new T.Matrix4().makeTranslation(TARGET.x, SPHERE.y, TARGET.y),
  });
  for (const [bx, bz, top] of [
    [-1.1, 10.4, 1.7],
    [0.1, 11.9, 2.4],
    [1.2, 13.5, 3.1],
  ])
    B.box('steel', [bx - 0.62, bottom, bz - 0.02], [bx + 0.62, top, bz + 0.02], { bevel: 0.004, solid: true });
  return B;
}

/** The door: a concrete slab that sinks into the floor. */
function door() {
  const B = new Builder(),
    box: Box = { min: [-DOOR.w / 2, 0, ROOM.z + 0.12], max: [DOOR.w / 2, DOOR.h, ROOM.z + 0.34] };
  B.box('concrete', [box.min[0] + 0.01, 0.01, box.min[2]], [box.max[0] - 0.01, DOOR.h - 0.01, box.max[2]], {
    c: [0.9, 0.9, 0.9],
    bevel: 0.008,
  });
  return { name: 'door', geos: B.build(), box };
}

export interface Sundial extends Level {
  solved: boolean;
}
export async function sundial({ asset }: Toolkit): Promise<Sundial> {
  const { sky } = await loadLandscape(asset('landscape.bin')),
    B = build(),
    inPool = (x: number, z: number) => Math.abs(x) < POOL.x && z > POOL.z0 && z < POOL.z1;
  let opened = 0;

  const level: Sundial = {
    name: 'Sundial',
    solved: false,
    spawn: { position: [3.7, 0, -4.9], yaw: 2.6, pitch: -0.05 },
    hour: 10.4,
    sun: SUN,
    world: { geos: B.build(), collisions: B.colliders, movers: [door()] },
    recipes: { fairConcrete, honedStone, bronze },
    materials,
    // the probe grid starts just above the floor
    probes: { min: [-5.75, 0.2, -6.75], cell: 0.5, n: [24, 12, 52] },
    shadow: { min: [-6, -1, -7], max: [6, 6, 19], standoff: 5 },
    rooms: [{ min: [-ROOM.x, 0, -ROOM.z], max: [ROOM.x, ROOM.h, ROOM.z] }],
    reflectionProbe: [0, 2, 0],
    water: { y: POOL.water, sheets: [[-POOL.x, POOL.z0, POOL.x, POOL.z1]] },
    floor: (x, z) => (inPool(x, z) ? POOL.bottom : 0),
    wadeDepth: (x, z, y) => (inPool(x, z) ? Math.max(0, POOL.water - y) : 0),
    footstep: (_x, _z, y) => (y < POOL.water ? 'water' : 'tile'),
    character: false,
    sky: { clouds: sky },
    ambience: { wind: 0.4, echo: 1.4, crickets: 0 },
    look: { horizon: 0, mist: 0, outdoorExposure: 0.4 },
    // a dark room pierced by one beam: the walls stay in half-light and the patch of sun keeps its detail
    grading: ({ night }) => ({ tint: 0.2, exposure: 0.45, highlights: 1 - night }),
    onFrame(dt, engine) {
      // the rule of the game: sunlight on the sphere opens the door, once and for all
      if (!level.solved && beam(engine.hour).distanceTo(TARGET) < 0.15) {
        level.solved = true;
        engine.timeScale = 0;
      }
      if (!level.solved || opened >= 1) return;
      opened = Math.min(1, opened + dt / 4);
      const k = opened * opened * (3 - 2 * opened);
      engine.movers.get('door')!.place(new T.Matrix4().makeTranslation(0, -k * (DOOR.h + 0.02), 0));
    },
  };
  return level;
}
