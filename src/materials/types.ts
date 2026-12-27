/** A way to paint a surface, written in GLSL. See recipes.ts for the library and docs/materials.md to write one. */
export interface Recipe {
  /** Body of the material: fills `s` (alb, n, ro, me, ao, wet, tr, spec). */
  surface: string;
  /** Functions placed before the body. */
  functions?: string;
  /** Preprocessor flags specific to the recipe. */
  flags?: Record<string, string | number>;
  /** Visible from both sides. */
  doubleSided?: boolean;
  /** Cut out by the transparency of the scan (foliage). */
  cutout?: boolean;
  /** Reads the scans of the level's props rather than those of the surfaces. */
  props?: boolean;
}

/** Years in the open air, for masonry that stands alone: a tower, a bridge, a ruin. */
export interface Weather {
  /** Stone by default. A roof only gets its moss and its uneven colour. */
  kind?: 'stone' | 'roof';
  /** Heights of the ledges, in metres, four at most: the rain runs down below them. */
  ledges?: readonly number[];
  /** Marks of a lake that rises and falls (`water.y`): dried mud in lines, then algae. */
  shore?: boolean;
}

/** A material of a level: a recipe and its settings. */
export interface Material {
  /** Name of a recipe from the engine or the level. */
  recipe: string;
  /** Roughness, for the recipes that ask for it (0 mirror, 1 matte). */
  roughness?: number;
  /** Free setting of the recipe: metal, or transmitted light for foliage. */
  metal?: number;
  /** Scan read by the recipes that leave the choice (wood). */
  layer?: string;
  /** Brightness of the chosen scan. */
  tone?: number;
  /** Replaces a scan of the recipe with another: { brick: 'rubble_stone' }. */
  scans?: Record<string, string>;
  /** Flags added to those of the recipe. */
  flags?: Record<string, string | number>;
  /** Stains, crust, lichens and moss laid over the recipe. */
  weather?: Weather;
  doubleSided?: boolean;
  /** Repeated objects keep the colours of their vertices, on top of their own tint. Fixed geometry always does. */
  tinted?: boolean;
  /** Uniforms specific to the material. */
  uniforms?: Record<string, { value: unknown }>;
  /**
   * Average colour seen by the indirect light, 0 to 1. Without it, the material takes no part in it (small objects,
   * glass).
   */
  albedo?: readonly [number, number, number];
  /** Share of the indirect light that passes through (foliage). */
  transmission?: number;
  /** false: casts no shadow. */
  shadow?: boolean;
  /** false: too small or too flat to show in a reflection or a shadow (blades of grass, leaves on the ground). */
  reflection?: boolean;
}
