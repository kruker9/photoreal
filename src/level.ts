import type * as T from 'three';
import type { Material, Recipe } from './materials/types';
import type { Engine } from './engine';
import type { SunPath } from './render/celestial';
import type { LampBody } from './render/lamps';
import type { Footstep } from './sound/sound';

export type V3 = [number, number, number];
export type V4 = [number, number, number, number];
/** Axis-aligned box, in metres. */
export interface Box {
  min: readonly number[];
  max: readonly number[];
}
export type Uniforms = Record<string, { value: any }>;

/**
 * What the engine asks the level, in GLSL. Everything is optional: each hook has a neutral default. Each text is the
 * body of a function, except `header`. Units: metres. `p`: world position.
 */
export interface Hooks {
  /** Uniforms, constants and functions of the level, available to every other hook. */
  header?: string;
  /** int zone(vec3 p): 0 outside, 1, 2… for each room. Default: the boxes in `rooms`. */
  zone?: string;
  /** float opening(vec3 p): 1 in an opening between two zones, 0 elsewhere. */
  opening?: string;
  // ---- roofs, walls and floors thinner than the probe grid (0.5 m) or than a texel of the shadow map (1 to 2 cm)
  /**
   * int probeZone(vec3 p): room of a probe. One caught in the thickness of a roof sees the sky: count it as outdoors,
   * or it draws a white line on the beams. Default: zone.
   */
  probeZone?: string;
  /** vec3 inward(vec3 p, float margin): brings p back into the room, at this distance from a thin roof or wall. */
  inward?: string;
  /** bool underFloor(vec3 p): does the ray from p to the sun cross a floor, hidden from the sun by a pierced roof? */
  underFloor?: string;
  /** bool covered(vec3 p, vec3 n): edges of boards or slates, closed by something thinner than a texel: no sun. */
  covered?: string;
  /** float nook(vec3 p): depth inside a nook the probes do not cover, 0 elsewhere. */
  nook?: string;
  /**
   * vec3 sunFilter(vec3 p, float blur): colour of the sunlight reaching p (stained glass, tarpaulins). White by
   * default.
   */
  sunFilter?: string;
  /** vec3 sunFilterFine(vec3 p, vec2 px): the same, in high quality, for surfaces. Default: sunFilter. */
  sunFilterFine?: string;
  /** float barrier(vec3 p, vec3 l): 0 if an edge stops the point light l before p. */
  barrier?: string;
  /**
   * vec4 windows(vec3 p, vec3 R, float spread): the openings, for the wet floors that reflect them. rgb: what comes
   * through in direction R from p, times the share that is open; a: that share. spread: blur per metre travelled.
   */
  windows?: string;
  /** float canopy(vec3 p, float blur): share of the sun that passes between the leaves in front of the panes. */
  canopy?: string;
  /**
   * float bounce(vec3 p, vec3 W): share of the light sent back by the water at W that reaches p, 0 if a floor or a deck
   * hides p from it. By default the engine reads it from a map drawn from under the water.
   */
  bounce?: string;
  /** void box(int z, out vec3 a, out vec3 b): box of room z, for reflections. Default: `rooms`. */
  box?: string;
  /** int water(vec3 p): 0 no water here, 1 calm pool, 2 open water. Inside the sheet itself, WATER_SHEET is defined. */
  water?: string;
  /**
   * float threshold(vec3 p): metres from p to the opening where the pool meets the open water, negative on the side of
   * the open water. The colour of one passes into the other there, instead of changing along a line.
   */
  threshold?: string;
  /** float air(vec3 p): density of the dust indoors, 1 by default. */
  air?: string;
  /** float wind(vec3 p): strength of the wind on plants, 1 when sheltered. */
  wind?: string;
  // ---- material wear; MAT_<recipe> is defined while each recipe compiles
  /** float puddles(vec3 p): where water settles, roughly -0.1 to 0.1; -1 nowhere. */
  puddles?: string;
  /** float dampness(vec3 p): dampness of the place, 0 to 1. */
  dampness?: string;
  /** float moss(vec3 p): extra moss on floors. */
  moss?: string;
  /** float litter(vec3 p): dead leaves and soil that the wind and the walls keep, 0 to 1. For the LITTER flag. */
  litter?: string;
  /** float dust(vec3 p): settled dust, 1 by default. */
  dust?: string;
  /** float wear(vec3 p): repeated footfall, 0 to 1. */
  wear?: string;
  // ---- water sheet
  /** float shore(vec3 p): 0 at the edge, 1 in the water. */
  shore?: string;
  /** float deep(vec3 p): 1 where the water is too deep to see the bottom. */
  deep?: string;
  /** vec3 waterGlints(vec3 R, float wR): sharp reflections of lights specific to the level. */
  waterGlints?: string;
  // ---- indirect light rays
  /** vec3 skyRay(vec3 d): what a ray sees when it hits nothing. */
  skyRay?: string;
  /**
   * bool rayStop(vec3 O, vec3 d, float t, out vec3 L): the ray stops before t (moving part, water); L receives its
   * light.
   */
  rayStop?: string;
  /** vec3 transmit(vec3 O, vec3 d, float t): colour picked up on the way (stained glass). */
  transmit?: string;
}

/** What a stretch of water does to the light that crosses it. */
export interface WaterBody {
  /** Its own colour, seen where it is deep. */
  colour?: V3;
  /** Red, green and blue lost per metre: from the sun down to the bottom, then from the bottom to the eye. */
  sunlight?: V3;
  view?: V3;
  /** Metres of water beyond which nothing more is lost: the bottom stays readable at a grazing angle. */
  sight?: number;
  /** Sunlight on the bottom between the caustics, then how much the waves concentrate it. */
  caustics?: readonly [number, number];
  /** How much silt dulls the colours of the bottom, 0 to 1. */
  silt?: number;
}
/** The water of the level: a pool (the `water` hook returns 1) and open water (2) can share one sheet. */
export interface Water {
  /** Water level. */
  y: number;
  /** Sheets: [x0, z0, x1, z1], and the step in metres at which to cut the sheet so that it follows `depth`. */
  sheets: readonly (readonly [number, number, number, number] | readonly [number, number, number, number, number])[];
  /** Depth under (x, z), for open water: the bottom fades out where it is deep, and sooner at a grazing angle. */
  depth?(x: number, z: number): number;
  pool?: WaterBody;
  open?: WaterBody;
  /**
   * What hides the low sun beyond open water, seen from the shore towards (dx, dz): height of the skyline over its
   * distance, then distance of the far bank. The sun stops glittering on the water when it goes behind.
   */
  skyline?: { from: readonly [number, number]; towards(dx: number, dz: number): readonly [number, number] };
  /**
   * The sun, the moon and the flashlight bounce off the water and dance on the walls: slope of the waves that carry
   * them, 0.0125 by default; 0 turns it off.
   */
  shimmer?: number;
}

/** A planar mirror (puddles, water): the engine only renders its reflection inside the visible cells. */
export interface Mirror {
  y: number;
  /**
   * Cells: [x0, z0, x1, z1, dampness, closed]. Dampness below 0.55: ignored. closed = 1: ignored while `open()` is
   * false.
   */
  cells: number[][];
  /** Is the mirror worth rendering from here? */
  active?(eye: T.Vector3): boolean;
  /** Are the cells marked closed visible? */
  open?(eye: T.Vector3): boolean;
}

/** Repeated object: one mesh, one material, and a matrix and tint per copy. */
export interface Instances {
  geo: T.BufferGeometry;
  mat: string;
  m: Float32Array | number[];
  c: Float32Array | number[];
  shadow: boolean;
  /** Beyond this distance the object is no longer drawn; nearer than `from` neither: another version takes over. */
  near?: number;
  from?: number;
  /** Is it worth drawing from here? For the plants of a garden that a closed door hides. Its shadow stays. */
  active?(eye: T.Vector3): boolean;
  /** Takes part in the indirect light. */
  bake?: boolean;
  /** Lighter versions, and the on-screen radii (in pixels) below which they take over. */
  lod?: T.BufferGeometry[];
  threshold?: number[];
  /** Average colour, for the indirect light. */
  mean?: number[];
}

/** Dirty pane: triangles, position within the pane, age, normal pointing indoors. */
export interface Pane {
  v: number[];
  uv: number[];
  k: number;
  n?: V3;
}

/** A part that moves: a door, a lift. The game moves it with engine.movers.get(name).place(matrix). */
export interface MovingPart {
  name: string;
  geos: Map<string, T.BufferGeometry>;
  /** Casts a sun shadow. true by default; false if the level computes it itself in sunFilter. */
  shadow?: boolean;
  /** Box at rest: it stops the indirect light and the player, and follows the part. For simple parts. */
  box?: Box;
  /** Does the indirect light follow it? true by default; false for small things that never come to rest. */
  light?: boolean;
  /** Two lighter versions, with the same materials: for the part seen beyond 7, then 24 times its radius. */
  lighter?: Map<string, T.BufferGeometry>[];
  /**
   * Many copies in a single draw call, such as lanterns set afloat on a lake: the tint of each. They are moved one by
   * one with place(matrix, copy). For small, slow things: the velocity of each copy is not drawn.
   */
  copies?: readonly V3[];
  /** Is it worth drawing from here? The hall behind a closed door. Its shadow stays. */
  active?(eye: T.Vector3): boolean;
}

/** A candle, a lantern, a stove: the engine lights it at its hour, makes it flicker and casts its shadows. */
export interface Lamp {
  /** In the level, or from the origin of the moving part it `follows`. */
  position: V3;
  /** Moving part that carries it: a lantern on a boat, the bulb of a lift. */
  follows?: string;
  /** Strength included: [2.4, 1.1, 0.4] for a storm lantern. */
  color: V3;
  /** Metres; negative: a fill light, with no halo, no shadow and no glint on the water. */
  range: number;
  /** 1 for a candle, 0.5 by default, 0 for a bulb. */
  flicker?: number;
  /** All day by default, from sunset, or once it is dark. */
  lit?: 'always' | 'dusk' | 'night';
  /** 0 out, 1 burning. Change it at any time: the player blows out a candle. */
  power?: number;
  body?: LampBody;
}

/** Something that floats. Its shape is a moving part, modelled around its own origin, z along its length. */
export interface Floating {
  /** Name of the moving part. */
  part: string;
  x: number;
  z: number;
  /** In radians. */
  angle: number;
  /** Its outline: a disc, or three along an axis of that half length, in metres. */
  radius: number;
  axis?: number;
  /** Height of its origin above the water, and depth below it, in metres. */
  height: number;
  draught: number;
  /** A small boat weighs 5, a ball 0.5. */
  mass: number;
  /** Rocking on calm water: pitch and roll, in radians. */
  sway: readonly [number, number];
  /** Radius of a ball, which rolls as it goes. */
  ball?: number;
  /** Moored at [x, z] by a line of that length, in metres: free within it, called back beyond. */
  mooring?: readonly [number, number, number];
}
export interface Floats {
  parts: Floating[];
  /** Keeps a disc of that radius and draught in the water by moving p. Returns true if it touched an edge. */
  banks(p: { x: number; z: number }, radius: number, draught: number): boolean;
}

/** A poster, a painting, a sign: an image laid flat on a support and worn with it. */
export interface Decal {
  /** Centre, on the surface of the support. */
  position: V3;
  /** Euler angles, in radians. At rest the image faces +z. */
  rotation?: V3;
  /** Width and height, in metres. */
  size: readonly [number, number];
  /** Part of the texture: left, bottom, width, height, from 0 to 1. The whole texture by default. */
  rect?: readonly number[];
  /** What it is laid on: it flakes with the plaster, follows the joints of the tiles, or stands on its own panel. */
  on?: 'plaster' | 'tiles' | 'panel';
}

/** A ladder: walking towards it climbs it. */
export interface Ladder {
  /** Foot of the ladder: [x, z]. */
  position: readonly [number, number];
  /** Direction the climber faces, unit vector: [x, z]. */
  facing: readonly [number, number];
  /** Height of the landing. */
  top: number;
}

/** Mesh supplied ready-made by the level (distant landscape). d: material of the depth pass. */
export interface CustomMesh {
  o: T.Mesh;
  m: T.Material;
  d: T.Material | null;
}

/** The built world. */
export interface World {
  /** Static geometry, one entry per material. Attributes: position, normal, uv, color. */
  geos: Map<string, T.BufferGeometry>;
  /** Distant scenery: no sun shadow, no flashlight. */
  far?: Map<string, T.BufferGeometry>;
  instances?: Instances[];
  collisions: Box[];
  panes?: Pane[];
  movers?: MovingPart[];
  /** Images laid on walls and panels. They share one texture: put several images side by side in it. */
  decals?: { texture: T.Texture; items: Decal[] };
  /** Meshes with their own programs: landscape() for a valley and its forest. */
  meshes?(o: { uniforms: Uniforms; common: string }): CustomMesh[];
}

/** One stop of the benchmark: the camera moves from `from` to `to` in four seconds. */
export interface TourStop {
  name: string;
  hour?: number;
  flashlight?: boolean;
  from: V3;
  to: V3;
  yaw: [number, number];
  pitch: number;
}

/** Where the player stands and what they look at. */
export interface Viewpoint {
  position: V3;
  yaw: number;
  pitch?: number;
}

/** Mood of the image. Only the first three are needed; the others refine a level that is compared with photographs. */
export interface Grading {
  /** Bluish shadows: 0 to 1. */
  tint: number;
  exposure: number;
  /** Held-back highlights: 0 to 1. */
  highlights: number;
  /** How much the eye opens once the sun is down: 1 by default, 0 keeps the daytime response. */
  evening?: number;
  /** Exposure of the outdoors seen from inside, then of the rooms seen from outside: 1 for no correction. */
  outdoors?: number;
  indoors?: number;
  /**
   * Exposure of the outdoors, in stops, wherever it is seen from: outside, or from a room through a door. A room then
   * finds its own exposure without what shows through its openings, and neither the way to the door nor a flashlight
   * changes the daylight. Replaces `outdoors` and `fixed`. About -2 for a sunny landscape, 2 under the moon.
   */
  held?: number;
  /**
   * Exposure of the outdoors in the soft reflections of the rooms: 1 by default, as bright as it really is. When a wide
   * opening shows a sky far brighter than the room, leaves and damp stones sparkle with it: lower this value.
   */
  reflected?: number;
  /** Adaptation of the eye: slope, offset (see `look.eyeAdaptation`). ceiling: how far it opens, in stops. */
  adaptation?: readonly [number, number];
  ceiling?: number;
  /** Outdoors, a photographer sets the exposure on the sun: share of that fixed exposure, and its value in stops. */
  fixed?: readonly [number, number];
  /**
   * With a fixed exposure, a wall in the shade that fills the view would look photographed at night: the exposure gives
   * in, and the white balance follows the shade instead of the sun. Gain of red, green and blue there, [1.1, 0.97, 0.93]
   * by default, and share applied, 0 to 1.
   */
  shade?: { balance?: V3; amount?: number };
  /** Local blending of the exposures (see `look.fusion`). */
  fusion?: V4;
  /** White balance: gain of red, green and blue. */
  balance?: V3;
  /**
   * Automatic white balance, like that of a camera: under a single orange light, from how many stops of red over blue it
   * acts, and the share it catches up. [1.25, 0.6] by default; a share of 0 keeps the light as it is.
   */
  autoBalance?: readonly [number, number];
  /** 0.4 by default. */
  contrast?: number;
  saturation?: number;
  /** Cool shadows and golden lights, 1.2 and 1 by default. */
  split?: readonly [number, number];
  /** Tint of the sun patches. */
  sunlit?: V3;
  /** Last touch, on the finished image, by brightness. */
  tones?: {
    /** How much the browns are calmed, then the shadows. */
    browns: number;
    shadows: number;
    /** Share applied, 1 by default. */
    amount?: number;
    /** Gain of the shadows, of the middle tones and of the lights. */
    cool?: V3;
    middle?: V3;
    lights?: V3;
  };
  /** Mood of the night. What is left out keeps the default of the engine, NIGHT in render/tones.ts. */
  night?: NightGrading;
}
export interface NightGrading {
  /** Adaptation of the eye: slope, offset; then with the flashlight on. */
  adaptation?: readonly [number, number];
  adaptationLit?: readonly [number, number];
  ceiling?: number;
  /**
   * A truly black room, without the flashlight: how many stops it asks for beyond the ceiling before the ceiling gives
   * in, then how far it does. [1.4, 1.2] by default: its walls can still be guessed.
   */
  givesIn?: readonly [number, number];
  /** In that same room, stops added to the shadows alone, 2 by default: patches of moonlight do not burn. */
  blackRoom?: number;
  /** Exposure added, in stops. */
  bias?: number;
  /** Colour of what is too dark for the cones, and how far it goes there. */
  rods?: V4;
  /**
   * What keeps its colour all the same: above which brightness (two bounds), from which red over green ratio on, and
   * whether leaves turn blue-green, 0 to 1.
   */
  colour?: V4;
  /** Gain of the shadows, then with the flashlight on; light added to them; gain of the lights. */
  shadows?: V3;
  shadowsLit?: V3;
  lift?: V3;
  lights?: V3;
  /** Brightness where the lights begin. */
  knee?: number;
  saturation?: number;
  contrast?: number;
  black?: V3;
  /** A source too bright for the sensor whitens: strength, from, to. */
  glare?: V3;
  /** Held-back highlights: from, strength. */
  shoulder?: readonly [number, number];
  /** Share of the golden sun patch curve kept at night. */
  curve?: number;
  /** Share of the local blending of the exposures. */
  fusion?: number;
  /** Share of `tones` kept at night. */
  tones?: number;
}
export interface TimeOfDay {
  hour: number;
  /** Height of the sun, in degrees. */
  elevation: number;
  /** 0 by day, 1 at night. */
  night: number;
}
/** The time, where the eye is and what lights it. */
export interface Moment extends TimeOfDay {
  /** Direction of the sun, or of the moon at night. */
  sun: T.Vector3;
  eye: T.Vector3;
  /** Share of the outdoors in what the eye sees, 0 to 1. */
  outside: number;
  /** Flashlight, 0 to 1. */
  flashlight: number;
  /** Closed room without windows (see `dark`), 0 to 1. */
  dark: number;
}
/** What a level changes in the light of an hour. */
export interface Daylight {
  /** Strength of the sun, 1 by default. A low sun that burns what it touches needs less. */
  sun?: number;
  /** Colour of the moonlight. */
  moon?: V3;
  /** Deep blue of the sky after sunset: 1 by default, 0 for a sky that stays neutral. */
  blueHour?: number;
  /**
   * Warm band low in the sky on the side of the sun, that stays after it has set and lights the walls that face it:
   * 0 by default, 0.5 for a clear evening over a lake.
   */
  glow?: number;
  /** Mist: thickness of the air per metre, then how much of it lies in the valleys. */
  mist?: readonly [number, number];
  /** Light in the air: focus around the sun, its strength, dust lit all around, softness in metres. */
  shafts?: V4;
  /** Share of the colour of the sun they keep, 1 by default. */
  shaftTint?: number;
  /** Dust in the air, 1 by day and 0.5 at night by default: the clearer the air, the deeper the shadows. */
  dust?: number;
}

/** The player's body: skeleton and scans, or nothing for a bare camera. */
export interface Character {
  /** 27-bone mesh (see docs/character.md). */
  model: string;
  /** Pack of six scan layers. */
  scans: string;
  /** The same pack, lighter, for the `textures` option. */
  light?: string;
}

/** Background sounds, 0 to 1, where the player is. */
export interface Ambience {
  wind?: number;
  /** Echo of the room. */
  echo?: number;
  drips?: number;
  creaks?: number;
  crickets?: number;
  /** Water against a wall or a bank. */
  lapping?: number;
  /** Birds by day, an owl at night. */
  birds?: number;
  /** Hearths that crackle. reach: metres at which they are half as loud, 2.6 by default. */
  fires?: { position: V3; reach?: number; force?: number }[];
}

/** A level: everything a game tells the engine. */
export interface Level {
  name: string;
  spawn: Viewpoint;
  /** Opening hour, 0 to 24. */
  hour: number;
  /** bearing: orientation of the level in degrees (0: the midday sun is towards +z). */
  sun?: SunPath;
  world: World;
  materials: Record<string, Material>;
  recipes?: Record<string, Recipe>;
  /** Scans in a fixed order; the others follow as the recipes need them. */
  scans?: string[];
  /** Scans of the props placed in the level. */
  props?: {
    layers: number;
    /** Address of pack k, six scans each. */
    pack: (k: number) => string;
    /** The same packs, lighter (see tools/lighten.js), for the `textures` option. */
    light?: (k: number) => string;
    cloth?: number;
    leaves?: number;
  };
  /** Volume where the indirect light is computed: corner, cell size in metres, number of probes per axis. */
  probes: { min: V3; cell: number; n: V3 };
  /** Volume covered by the sun shadow map; standoff: distance of occluders outside the volume. */
  shadow: Box & { center?: V3; standoff?: number };
  /** Rooms: their walls are used by reflections and, without a `zone` hook, to tell inside from outside. */
  rooms?: Box[];
  /** Viewpoint of the ambient reflections. */
  reflectionProbe: V3;
  /** Eight at most, counting those of `engine.setLight`: a lamp takes the number of its place in the list. */
  lamps?: Lamp[];
  water?: Water;
  /** What drifts on the water, and moves aside when the player wades through. */
  floats?: Floats;
  /** Sharp reflections: wet floors and water. If omitted, the water reflects wherever its sheets are. */
  mirrors?: { puddles?: Mirror; water?: Mirror };
  /** Floor height under (x, z), without props. y: height of the player. */
  floor(x: number, z: number, y: number): number;
  /** Depth of water at the player's feet. */
  wadeDepth?(x: number, z: number, y: number): number;
  ladders?: Ladder[];
  /** Sound of footsteps here. */
  footstep?(x: number, z: number, y: number): Footstep;
  /**
   * Share of the outdoors in what the eye sees: 0 deep inside a room, 1 outside. Default: from the distance to the
   * edge of the rooms.
   */
  outside?(eye: T.Vector3): number;
  /** Wall outside the collision boxes hit by the flashlight beam; writes its normal. */
  wall?(x: number, y: number, z: number, normal: T.Vector3): boolean;
  /** The photographed sky of the level; otherwise a computed sky. */
  sky?: {
    clouds: T.Texture;
    offset?: number;
    drift?: number;
    density?: number;
    /** By day: gain of the sun on the clouds, then of the light of the sky on them, 2.6 and 1.6 by default. */
    sunlit?: number;
    shaded?: number;
    /** Deeper blue of the open sky, 0 to 1: 0.6 by default. */
    blue?: number;
  };
  /** Panes: tint of what is seen through them, and how clear they are, 0 to 1. Neutral and clear by default. */
  glass?: { tint: V3; clear: number };
  glsl?: Hooks;
  /** Uniforms of the level, added to the engine's (or replacing them). */
  uniforms?: Uniforms;
  /** false: no body, only a camera. Default: the engine's character. */
  character?: Character | false;
  /** What is heard all the time; a function is asked at every image, for instance to follow the distance to the water. */
  ambience?: Ambience | ((ear: T.Vector3) => Ambience);
  look?: {
    /**
     * Exposure of the outdoors seen from deep inside a room: 0.14 recovers the windows like a photographer would, 1
     * leaves them white.
     */
    outdoorExposure?: number;
    /** Exposure: adaptation of the eye. */
    eyeAdaptation?: [number, number];
    /** Local blending of the exposures. */
    fusion?: [number, number, number, number];
    /** Thickness of the outdoor air. */
    outdoorAir?: number;
    /** 1, humid air: everything beyond forty metres pales. 0, clear air: only the side of the sun does. */
    haze?: number;
    /** Height of the treeline in sky reflections: 1 wooded hills, 0 bare horizon. */
    horizon?: number;
    /** Morning and evening mist: 1 mountain lake, 0 none. */
    mist?: number;
    /** View distance, in metres. */
    viewDistance?: number;
    /** Wet floors, 0 to 1: darker, glossier, and the puddles spread. */
    dampness?: number;
  };
  /** Called at every image. */
  grading?(m: Moment): Grading;
  /** Called when the hour changes. */
  daylight?(t: TimeOfDay): Daylight;
  /** Is this point in a closed room, dark in full daylight? 0 to 1. */
  dark?(eye: T.Vector3): number;
  /** Dripping points: [x, z]. */
  leaks?: [number, number][];
  tour?: TourStop[];
  /**
   * Views drawn once during the loading, both ends of every stop of `tour` by default. The graphics card prepares an
   * object the first time it appears, and the image freezes meanwhile, for up to a tenth of a second. In a generator,
   * open a door between two views, and close it after the last one.
   */
  preview?(engine: Engine): Iterable<Viewpoint>;
  /** Scenes the level draws itself, from onFrame: their programs are compiled during the loading. */
  scenes?: T.Scene[];
  /** Called every frame, once the camera is in place: animate moving parts and lights. */
  onFrame?(dt: number, engine: Engine): void;
}
