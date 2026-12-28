# Levels

A `Level` holds everything a game tells the engine. The full type, with a comment on each field, is in [`src/level.ts`](../src/level.ts). This page explains how the parts fit together.

`createEngine` takes a level, or a function `(toolkit) => level` when building it needs the renderer: `toolkit.asset(name)` gives the address of an engine file and `toolkit.noise` a copy of the shared noise texture.

## Geometry

`world.geos` maps a material name to one `BufferGeometry` with `position`, `normal`, `uv` (in metres) and `color`. `Builder` makes it for you: `box`, `beam`, `wood`, `lath`, `rope`, `tube`, `lathe`, and `add` for any three.js geometry. Give edges a small `bevel` (6 to 12 mm): edges that catch the light do a lot for realism.

- `world.instances`: repeated objects, with lighter versions for the distance (`lod`). `near` and `from` hand over from one object to another by distance; `active(eye)` leaves out what cannot be seen from here, and its shadow stays.
- `world.movers`: doors, lifts. Give a mover a `box` so that it stops light and the player. `lighter` holds its versions for the distance; `light: false` keeps small things that never rest out of the indirect light. `copies` draws many of them at once, such as the lanterns set afloat on a lake: one tint each, then `place(matrix, copy)`.
- `world.panes`: dirty window glass.
- `world.far`: distant scenery, with no sun shadow.
- `world.decals`: posters, murals and signs. They share one `texture`; each item gives its centre, size, rotation, the `rect` it uses in the texture, and what it is laid `on`: `plaster` (it flakes with the wall), `tiles` or its own `panel`.
- `world.meshes`: meshes with their own shaders. `landscape()` returns a valley and its forest: see [Landscape](#landscape).
- `world.collisions`: axis-aligned boxes that stop the player. `floor(x, z, y)` gives the ground height.
- `ladders`: the foot, the direction the climber faces and the height of the landing. Walking towards a ladder climbs it.

## Landscape

`landscape(terrain, woods, images, toolkit, options)` draws a valley and thousands of photographed trees, down to the mountains. `loadLandscape(asset('landscape.bin'))` gives the images of the trees and the clouds of `sky.clouds`; `loadSky` gives the clouds alone, for a level without a forest.

- `terrain`: a mesh finer near the player than far away. Its `uv` hold the distance to the shore in metres (negative under water, 400 far from any water) and the share of forest, 0 in the meadows to 1 under the trees. Beyond the last trees, the ground paints the forest itself: give it the same share as your planting.
- `woods`: one card per tree, from the nearest to the farthest. `TREES` lists them with their size in metres: spruces, broadleaves, a bush, and `band1` to `band6`, thirty trees on one card for the slopes beyond 700 m. Mix the species, vary scale and tint, and let the crowns touch.
- `horizon`: what hides the sky from each tree. It is what turns cards into a forest: the sun only reaches the treetops, and the gaps stay dark. `horizons(woods, ground, { canopy })` computes it; for thousands of trees, run it offline and keep the result.
- `clouds`: darkness of the shadows that the clouds drag over the hills.

## Indirect light

`probes` is a regular grid: `min` corner, `cell` size and `n` counts. 50 cm is a good cell size.

- At most **96 probes along z**. Orient a long level along z.
- Start the grid just above the floor and end it just below the ceiling. Probes buried in matter are detected and ignored, but they are wasted.
- Go slightly past the outer walls, so that surfaces near them have probes on both sides of openings.
- Outside the grid, light comes from the sky alone.
- The ray hits of the whole grid share one texture, so deep grids get fewer rays per probe on GPUs with a small texture limit.

## Inside and outside

`rooms` lists the boxes of your rooms. The engine uses them to tell inside from outside, to place reflections on the right walls and to adapt the exposure. For shapes that boxes cannot describe, write the `zone` hook.

A closed room without windows can be declared with `dark(eye)`: the eye opens there, and `grading` receives it.

## Lamps

`lamps` lists up to eight candles, lanterns, stoves and bulbs. The engine lights each one at its hour (`lit`), makes it flicker and casts its shadows. `body` describes the lamp itself: `clearance` from the flame to the glass, the `posts` of a storm lantern, the barred `window` of a stove. `softness` keeps what stands right against it from burning: raise it for a lantern hung a hand from its post. `veiled` puts paper or frosted glass around the flame. Write `power` to put a lamp out during play. A lamp that `follows` a moving part goes where it goes: a lantern on a boat. A `flame` material tinted with the number of the lamp goes with it.

## Sun, sky and shadows

- `sun`: `bearing` turns the level relative to the sun, `latitude` and `declination` set its path. `new Celestial(sun).sun(hour)` gives its direction, which is handy for design. `moon` chooses where the moon rises.
- `shadow`: the volume covered by the sun shadow map. Keep it tight; `standoff` includes occluders further away.
- `sky`: a photographed cloud layer, otherwise a clear computed sky.
- `look`: mist, treeline, view distance, `dampness` of the floors.
- `grading(moment)` develops the image. It is called at every image with the hour, the place of the eye, the flashlight and the dark rooms. Without it, the level takes the photographic preset: rooms and outdoors each have their own exposure (`held`), the shadows are deep and cool, the lights warm, from dawn to night. Start from it, and change only what is yours:

  ```ts
  import { photographic } from 'photoreal-engine';

  grading: (m) => photographic(m, { reflected: 0.15, night: { blackRoom: 1 } }),
  ```

  Everything it returns is documented on the `Grading` type: exposure of the rooms, `held` for the outdoors, `indoors` seen from outside, how much of a bright sky the leaves and damp stones of a room reflect (`reflected`), white balance, contrast, tones of the shadows and lights, `night`.

- `daylight(time)` is called when the hour changes: strength of the `sun`, colour of the `moon`, `mist`, light `shafts`, `dust` in the air, and `glow`, the warm band that stays low in the sky after sunset and lights the walls that face it.
- `glass` tints what is seen through the panes.

## Water

`water` gives the level and the rectangles of the sheets. `wadeDepth` tells how deep the player stands. `mirrors` limits where reflections are rendered, and tells when they are not worth it.

A level can hold two waters: `water.pool` (the `water` hook returns 1) and `water.open` (it returns 2), each with its colour, the light it loses per metre, its caustics and its silt. For a lake, `depth(x, z)` fades the bottom where it is deep, and `skyline` tells what hides the low sun on the far bank. Where the two meet, the `threshold` hook blends one into the other.

The sun, the moon and the flashlight bounce off the water and dance on the walls: `shimmer` sets the slope of the waves, 0 turns it off. Walls, columns and doors stop that light on its way, moving parts included; the `bounce` hook answers in place of the geometry when a level knows better.

`floats` makes moving parts drift, turn, bump into each other and move aside when the player wades through. `banks` keeps them in the water. `mooring` holds one of them near a point.

## Sound

Everything is synthesised. `ambience` sets the background, or a function of the place of the ear: wind, echo, drips, lapping water, birds, fires that crackle where they are. `footstep` names the ground under the player. `engine.sound.play(kind, position)` places a thud or a knock, `engine.sound.roll(speed, position)` a heavy door on its rail.

## Hooks

Hooks are GLSL function bodies in `level.glsl`. Each is optional and has a neutral default. `p` is a world position.

| Hook                                                    | Use                                                        |
| ------------------------------------------------------- | ---------------------------------------------------------- |
| `header`                                                | uniforms, constants and functions for the other hooks      |
| `zone`, `opening`, `nook`, `box`                        | shape of the rooms                                         |
| `sunFilter`, `sunFilterFine`, `transmit`                | stained glass and tarpaulins that colour the sun           |
| `barrier`                                               | edges that stop point lights                               |
| `canopy`                                                | shade of the leaves in front of the panes                  |
| `windows`                                               | openings that damp floors mirror                           |
| `water`, `shore`, `deep`, `waterGlints`                 | water                                                      |
| `bounce`                                                | what hides the light sent back by the water, by hand       |
| `air`, `wind`                                           | dust density, wind on plants                               |
| `puddles`, `dampness`, `moss`, `litter`, `dust`, `wear` | wear read by the material recipes                          |
| `probeZone`, `inward`, `underFloor`, `covered`          | roofs, walls and floors thinner than the grid of the light |
| `skyRay`, `rayStop`                                     | what the indirect light rays see beyond the world          |

Values that change during play go through `level.uniforms`, declared in `header`.

## Each frame

`onFrame(dt, engine)` runs once the camera is in place, before drawing. Animate movers and lights there. After moving a light yourself, call `engine.refresh()` so that the indirect light catches up quickly. `engine.clock` gives the hour, the height of the sun and how dark it is.

A level that renders a scene of its own from there, into a texture for instance, lists it in `scenes`: its programs are compiled during the loading instead of holding up the first image.

The graphics card prepares an object the first time it appears, and the image freezes meanwhile. The engine therefore draws each stop of `tour` once during the loading. `preview` gives other views, one for each corner of the level. A generator can open a door in between:

```ts
*preview(engine) {
  yield { position: [4, 0, -12], yaw: 1.3 };
  door.set(1);
  yield { position: [4, 0, -18], yaw: 0.3 };
  door.set(0);
}
```

`engine.player.place({ position, yaw, pitch })` puts the player somewhere at once: a door to another place, a checkpoint.

`engine.player.within(points, reach)` tells which of these points the hand can reach, in front of the player, or -1: the lantern to light, the drawer to open. Call it from `onKey`, and to show a hint.

`engine.guide(steps)` leads the player on a tour, as if someone held the keys:

```ts
engine.controls.play(true);
const finished = await engine.guide([
  { look: [0, 0], wait: 3 },
  { to: [1.5, -4], look: [0.6, -0.1], hour: 19.5 },
  { begin: () => door.open(), wait: 4 },
  { to: [0, -9], pace: 0.9, hour: 21, flashlight: true, wait: 5 },
  { cut: [6, 2, 1.6, 0], wait: 4 },
], (dark) => veil.classList.toggle('dark', dark));
```

`cut` changes the shot: the step begins somewhere else, x, z, yaw and pitch. The function given last darkens the page before the cut and brings it back after, in about a second; without it the cut is sharp.

For anything else, `engine.player.aim(yaw, pitch)` turns the head smoothly and `engine.player.autoMove` walks at a given velocity.
