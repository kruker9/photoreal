# Materials

A **material** is a named entry of `level.materials`: a recipe plus its settings. A **recipe** is a way to paint a surface, written in GLSL.

```ts
materials: {
  wall: { recipe: 'peeling_wall', albedo: [0.33, 0.28, 0.2] },
  barn: { recipe: 'wood', layer: 'grey_wood', tone: 2, albedo: [0.12, 0.11, 0.1] },
  cloth: { recipe: 'plain', roughness: 0.92, flags: { FABRIC: 1 }, doubleSided: true },
  ruin: { recipe: 'peeling_wall', scans: { limewashed_brick: 'brick' }, albedo: [0.3, 0.2, 0.15] },
}
```

`tinted: true` keeps the vertex colours of repeated objects, for reeds or flowers modelled in several colours.

`albedo` is the average colour of the surface, in linear values from 0 to 1. The indirect light uses it. Leave it out for small objects.

`weather` adds years in the open air to any recipe, for masonry that stands alone: rain running down below the `ledges`, black crust, lichens, moss, and with `shore` the marks of a lake that rises and falls. A bell tower standing in water:

```ts
tower: { recipe: 'stone', weather: { ledges: [3.1, 6.8, 11, 12], shore: true } },
spire: { recipe: 'slate', weather: { kind: 'roof' } },
```

## Engine recipes

| Recipe                                                     | Surface                                                                                                                                                         |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `peeling_wall`                                             | limewash and plaster falling off brick, streaks, moss at the base                                                                                               |
| `stone`, `submerged_stone`                                 | moulded stone; cut stone going down into water                                                                                                                  |
| `concrete`, `concrete_floor`                               | formed concrete with streaks; aggregate floor with joints, stains and puddles                                                                                   |
| `littered_floor`                                           | damp hall floor: dead leaves and soil along the walls, puddles, mirrored windows                                                                                |
| `wood`                                                     | scanned planks: choose `layer` and `tone`                                                                                                                       |
| `worn_wood`, `painted_wood`, `roof_battens`                | bare, flaking paint, underside of a roof                                                                                                                        |
| `painted_iron`, `painted_metal`, `rusty_pipe`, `cast_iron` | metals                                                                                                                                                          |
| `cobbles`, `silt`, `shore`, `rubble`, `slate`              | grounds and roofs                                                                                                                                               |
| `masonry_chip`                                             | broken brick, concrete, tile or plaster (`BREAK` flag 0 to 3)                                                                                                   |
| `plain`                                                    | small modelled objects: leather, plastic, card, or fabric with the `FABRIC` flag                                                                                |
| `rope`, `paper`, `wax`                                     | laid rope; written or printed sheets; candles that let light in                                                                                                 |
| `foliage`, `grass`, `bark`                                 | plants                                                                                                                                                          |
| `prop`                                                     | scanned objects with their own textures: see [Objects](objects.md)                                                                                              |
| `bulb`, `flame`                                            | string lights; a flame burns with the point light it surrounds, or, tinted `[lamp, 0, 0]` (candle) and `[lamp, 0, glow]` (embers), with the lamp of that number |
| `decal`                                                    | posters and signs: used by `world.decals`, no material to declare                                                                                               |

## Scans

One file per surface in `assets/scans`. Only those your recipes mention are loaded.

`aggregate_concrete` `blue_clapboard` `brick` `broken_slabs` `broken_tiles` `brown_planks` `corrugated_metal` `cracked_plaster` `cut_stone` `dead_leaves` `dirty_tiles` `fine_rubble` `formed_concrete` `green_paint` `grey_plaster` `grey_wood` `limewashed_brick` `mixed_planks` `moldy_plaster` `mossy_pavers` `old_wood` `painted_planks` `pebbles` `peeling_painted_wood` `plaster_over_brick` `rubble_stone` `rusted_sheet` `rusty_painted_metal` `shingles` `soil` `torn_tiles`

## Writing a recipe

A recipe fills the struct `s`. Put it in `level.recipes` under the name your materials use.

```ts
const terracotta: Recipe = {
  surface: /* glsl */ `
  frame(vUv);                                  // tangent frame, needed before tn()
  setVar(S_grey_plaster, vUv * .5, a, b);      // read a scan without visible repetition
  float patch_ = nz(vUv * .2).g;               // shared noise, slow variation
  s.alb = vec3(.55, .27, .16) * lum(a.rgb) * 2.2 * (.85 + .3 * patch_) * vC;
  s.ro = mix(.6, .8, b.z);
  s.n = tn(b.xy * .4);
  s.ao = b.w;
`,
};
```

| Field of `s` | Meaning                                               |
| ------------ | ----------------------------------------------------- |
| `alb`        | colour, linear                                        |
| `n`          | normal; build it with `tn(xy)`                        |
| `ro`, `me`   | roughness, metal, 0 to 1                              |
| `ao`         | cavities, 1 open                                      |
| `wet`        | film of water, 0 to 1: becomes a mirror               |
| `film`       | dampness that mirrors the windows, 0 to 1             |
| `tr`         | light passing through (leaves)                        |
| `spec`       | strength of the highlight                             |
| `glow`       | light it gives off, whatever the exposure of its room |

| Available                    | What it gives                                                       |
| ---------------------------- | ------------------------------------------------------------------- |
| `vUv`, `vW`, `vC`, `gN`      | uv in metres, world position, vertex tint, geometric normal         |
| `setTex`, `setVar`           | a scan: `a` = colour and height, `b` = normal xy, roughness, cavity |
| `nz(p)`, `h42(p)`, `h12(p)`  | noise; random numbers per cell                                      |
| `micro`                      | fine shadows of the relief under grazing light, stored in `gMic`    |
| `hb`, `net`                  | blend two materials by height, soft or with a ragged edge           |
| `chips`, `addDust`, `puddle` | small chips, settled dust, puddles                                  |
| `des`, `lum`, `sat`, `ov`    | desaturate, luminance, clamp, overlay                               |

Advice that makes the difference:

- Photographs first. A scan with slow noise on top looks better than any formula.
- Vary at three scales: grain, stains of 20 to 50 cm, and drifts over several metres.
- Fade any line thinner than a pixel instead of widening it. `fwidth` gives the size of a pixel. See the joints in `examples/sundial/level.ts`.
- Keep albedos below about 0.6. Real white paint is 0.8 at most, and the light bounces.
- Inside a loop, read textures with `textureLod` or `textureGrad`, never `texture`. Six recipes share a program, and the Windows compiler would then compute all six for every pixel.
- Avoid `discard` outside foliage. It costs about 2 ms per frame in 4K.
- A program reads 16 textures at most, 10 of them are the engine's. The engine never packs recipes beyond that, but a level that adds many of its own should put several drawings in one texture.
- Do not put backticks in GLSL comments: the shader lives in a template string.

Recipes that light the same way are compiled together, six at a time, which makes the first load much shorter. Names never clash: what a recipe declares in `functions` stays its own. A uniform is the exception, as the same name is the same uniform for all of them.
