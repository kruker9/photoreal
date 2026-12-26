# Levels

A `Level` holds everything a game tells the engine. The full type, with a comment on each field, is in [`src/level.ts`](../src/level.ts). This page explains how the parts fit together.

`createEngine` takes a level, or a function `(toolkit) => level` when building it needs the renderer: `toolkit.asset(name)` gives the address of an engine file and `toolkit.noise` a copy of the shared noise texture.

## Geometry

`world.geos` maps a material name to one `BufferGeometry` with `position`, `normal`, `uv` (in metres) and `color`. `Builder` makes it for you: `box`, `beam`, `wood`, `lath`, `rope`, `tube`, `lathe`, and `add` for any three.js geometry. Give edges a small `bevel` (6 to 12 mm): edges that catch the light do a lot for realism.

- `world.instances`: repeated objects, with lighter versions for the distance.
- `world.movers`: doors, lifts. Give a mover a `box` so that it stops light and the player.
- `world.panes`: dirty window glass.
- `world.far`: distant scenery, with no sun shadow.
- `world.decals`: posters, murals and signs. They share one `texture`; each item gives its centre, size, rotation, the `rect` it uses in the texture, and what it is laid `on`: `plaster` (it flakes with the wall), `tiles` or its own `panel`.
- `world.meshes`: meshes with their own shaders. `landscape()` returns a valley and its forest.
- `world.collisions`: axis-aligned boxes that stop the player. `floor(x, z, y)` gives the ground height.
- `ladders`: the foot, the direction the climber faces and the height of the landing. Walking towards a ladder climbs it.

## Indirect light

`probes` is a regular grid: `min` corner, `cell` size and `n` counts. 50 cm is a good cell size.

- At most **96 probes along z**. Orient a long level along z.
- Start the grid just above the floor and end it just below the ceiling. Probes buried in matter are detected and ignored, but they are wasted.
- Go slightly past the outer walls, so that surfaces near them have probes on both sides of openings.
- Outside the grid, light comes from the sky alone.
- The ray hits of the whole grid share one texture, so deep grids get fewer rays per probe on GPUs with a small texture limit.

## Inside and outside

`rooms` lists the boxes of your rooms. The engine uses them to tell inside from outside, to place reflections on the right walls and to adapt the exposure. For shapes that boxes cannot describe, write the `zone` hook.

## Sun, sky and shadows

- `sun`: `bearing` turns the level relative to the sun, `latitude` and `declination` set its path. `new Celestial(sun).sun(hour)` gives its direction, which is handy for design. `moon` chooses where the moon rises.
- `shadow`: the volume covered by the sun shadow map. Keep it tight; `standoff` includes occluders further away.
- `sky`: a photographed cloud layer, otherwise a clear computed sky.
- `look`: exposure of the outdoors seen from inside, mist, treeline, view distance, `dampness` of the floors. `grading` changes the mood by hour. After sunset the engine opens the eye by itself: softer contrast, blue sky, sky-lit shadows. `evening: 0` in the grading turns that off.

## Water

`water` gives the level and the rectangles of the sheets. `wadeDepth` tells how deep the player stands. `mirrors` limits where reflections are rendered, and tells when they are not worth it.

## Hooks

Hooks are GLSL function bodies in `level.glsl`. Each is optional and has a neutral default. `p` is a world position.

| Hook | Use |
|---|---|
| `header` | uniforms, constants and functions for the other hooks |
| `zone`, `opening`, `nook`, `box` | shape of the rooms |
| `sunFilter`, `sunFilterFine`, `transmit` | stained glass and tarpaulins that colour the sun |
| `barrier` | edges that stop point lights |
| `water`, `shore`, `deep`, `waterGlints` | water |
| `air`, `wind` | dust density, wind on plants |
| `puddles`, `dampness`, `moss`, `dust`, `wear` | wear read by the material recipes |
| `skyRay`, `rayStop` | what the indirect light rays see beyond the world |

Values that change during play go through `level.uniforms`, declared in `header`.

## Each frame

`onFrame(dt, engine)` runs once the camera is in place, before drawing. Animate movers and lights there. After moving a light yourself, call `engine.refresh()` so that the indirect light catches up quickly.
