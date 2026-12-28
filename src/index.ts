/** PhotoReal Engine: a photorealistic game engine for the web, on top of three.js. */
export { createEngine, Engine, type Toolkit, type Options, type PhotoOptions } from './engine';
export type * from './level';
export type { Material, Recipe, Weather } from './materials/types';
export { RECIPES } from './materials/recipes';
export { usedScans } from './materials/compiler';
export type { Settings } from './render/pipeline';
export { inspectDevice, type Device } from './device';
export { desktop, type Desktop } from './desktop';
export { type Quality, type Smoothness } from './quality';
export { download } from './files';
export type { Mover } from './render/stage';
export type { Noise } from './render/textures';
export { photographic, outdoorStops } from './render/photographic';
export { Celestial, type SunPath } from './render/celestial';
export { horizons, type HorizonOptions } from './geometry/forest';
export {
  TREES,
  TREES_SIZE,
  landscape,
  loadLandscape,
  loadSky,
  type Landscape,
  type LandscapeOptions,
  type Woods,
} from './render/landscape';
export type { LampBody } from './render/lamps';
export { GRIME } from './render/glsl/water';
export { blit } from './render/textures';
export { n as glslFloat, v3 as glslVec3 } from './render/glsl/hooks';
export * from './geometry/builder';
export { rng, vnoise } from './geometry/random';
export { loadPieces, Stock, type Piece, type Pieces, type PutOpts } from './geometry/pieces';
export type { Player } from './player/player';
export type { TourStep } from './player/tour';
