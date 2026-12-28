# Changelog

What changes for someone making a game with the engine. The format follows [Keep a Changelog](https://keepachangelog.com), and versions follow [Semantic Versioning](https://semver.org).

## [Unreleased]

## [0.6.0] - 2026-12-28

The light of a photograph, for every level: a preset holds what was tuned scene by scene, and the image costs fewer pixels.

### Added

- `photographic(moment, own)`: the look of a well-taken photograph from dawn to night, now the default of a level without `grading`. A level calls it from its own `grading` to change only what depends on it.
- `held` in the grading: the outdoors keep one exposure wherever they are seen from, through a door or from the lawn, and a room finds its own without them. Neither the way to the door nor the flashlight changes the daylight any more.

### Changed

- With `settings.scale` below 1, the image is rebuilt at the size of the screen from the images before it, each shifted by a fraction of a pixel. At 0.67, less than half the pixels are drawn and the difference is hard to see. Automatic quality uses it too.
- The sun has its true size, half a degree, with a halo and an irregular glare. The clouds open around it, and stay sharp at the size of the screen.
- The flashlight lives with the player: it swings with each step, more when running, and follows the eyes a little late. Its beam fades towards its edge, and what it lights up close no longer burns. Running takes 180 steps per minute, no longer 229. On a moonlit night outdoors, it lights the way as well as in a room.
- Outdoors by day, the exposure opens when shade fills the view.
- Scanned props are dirtier: runs, stains, and dust on what faces up.
- Trees and bushes of a forest keep leaves of the right size when seen from close, instead of melting.
- Where a pool meets the open water, the exposure of the drowned bottom changes over ten metres, no longer along a line.
- While `freeView` is set, the plants, the level of detail and the hooks of the level follow that camera, no longer the player.

### Fixed

- The whole image moved by up to half a pixel from one image to the next, which blurred it and made fine details crawl.
- Details thinner than a pixel no longer turn into dark specks when nothing moves.
- The beam of a flashlight just turned off stayed in the dark as a grey disc for half a second.
- A view without anything lit up by the flashlight could leave the image black.

## [0.5.0] - 2026-12-27

On an RTX card, the light, the reflections and the lamp shadows of every pixel are now found by rays.

### Added

- Ray tracing in the desktop application, on graphics cards that have the cores for it: the indirect light, the soft reflections and the shadows of the lamps are computed for each pixel, objects included, instead of being read from the probes, from one picture of the level and from shadow maps. It turns on by itself, and the engine goes back to the probes when the card cannot trace rays or cannot keep up. Nothing to change in a game: [Ray tracing](docs/ray-tracing.md) says what a level should know.
- `rtx: 'off'` in the options of `createEngine`, and `--rtx=off` for the application, to do without. `engine.rtx` tells what the rays do.

### Changed

- A level that draws a texture itself and reads it in a hook must mark it with `needsUpdate` after each drawing, for the rays to see it.
- Lists of programs compiled ahead must be made again, as with every version: `tools/programs.js`.

## [0.4.0] - 2026-12-27

A game made with the engine is now also an application for the computer.

### Added

- `photoreal-desktop run dist` opens a built game in its own window, and `photoreal-desktop build dist` makes the Windows application, from any system. Add `electron` and `@electron/packager` to your game first: [On a computer](docs/desktop.md).
- `desktop`: what a game can ask of the application around it, such as `desktop.quit()`. It is undefined in a browser.

### Changed

- The examples are drawn and compared in the desktop application, no longer in a browser. `npm run desktop` opens them there.

## [0.3.1] - 2026-12-27

Nothing changes in the engine itself: this version makes the next ones safer to follow.

### Added

- From now on, every version has its tag, its notes and its package on [GitHub](https://github.com/kruker9/photoreal/releases): a game can stay on the one it chose, for example with `npm install github:kruker9/photoreal#v0.3.1`.
- Every change is now tested before it is published: how the player moves, the path of the sun, automatic quality, geometry, floating things, and the image of three examples.
- The README says what the engine does today and what is planned.

## [0.3.0] - 2026-12-27

The world beyond the doors: forests and mountains that hold in full daylight, weathered stone, clearer lakes, and a lighter engine.

To upgrade a level that calls `landscape()`: the centre and the trees are now options, `landscape(terrain, woods, images, toolkit, { center, trees, size })`; the second `uv` of the terrain is the share of forest, 0 to 1; and `TREES` holds other trees. Four of the old ones remain, some under a new name: `broadleaf1`, `broadleaf3` (now `broadleaf2`), `pin1` (now `pine1`) and `fir4` (now `fir1`). The spruces replace the other firs, and `bush` the two bushes.

### Added

- `level.preview`: views drawn once during the loading, so that the image no longer freezes the first time a place comes into sight. By default, the stops of `tour`.
- `engine.player.place()` puts the player somewhere at once, standing still.
- `reflected` in the grading: how much of a bright sky a dark room reflects. Lower it when leaves and damp stones sparkle in front of a wide open door.
- Forests that hold in full daylight: 18 trees and bushes cut out of photographs, bands of trees for the far slopes, and `horizons`, which works out what each tree hides from the others.
- The clouds drag their shadow over the hills: `clouds` in the options of `landscape()`.
- `weather` on a material: rain running below the ledges, lichens, moss and the marks of the water, over any recipe.
- `loadSky` loads the photographed sky without the trees.

### Changed

- Indirect light costs less: one pass of rays where there were two or three, long slanted triangles cut before the rays meet them, and at rest most images no longer cast any. The image stays the same.
- At night the haze darkens with the sky: distant hills no longer glow in front of it.

### Fixed

- Water, seen from its banks, no longer takes the shade of the nooks of its bottom, which drew a straight line across the lake where the bottom ends. Reflections there are clearer.
- With `programs`, a first launch freezes the page less while the longest materials compile: 1.7 seconds at worst instead of 2.8 in our largest level, on a laptop RTX 5070.
- Light sent back by the water no longer leaves stains behind the cracks of a closed door.
- The nooks of a level (`nook`) no longer receive light from the sky, which made the doors at their end far too bright.
- Walking past an object no longer leaves copies of it on the scenery it uncovers, most visible in the shade.

## [0.2.0] - 2026-12-27

The light of a whole evening: stained glass, lanterns that cast their shadows, water that sends the sun back, real nights. A first launch is far shorter, and a scene fits in a web page.

To upgrade, rename three settings of `water`: `absorption` is now `pool.sunlight`, `pool` is `pool.colour`, `uncapped` is `open.colour`. Default tones and nights are darker; a level with its own `grading` keeps its exposure and its tint.

### Added

- Posters, murals and signs laid on walls, worn with their support: `world.decals`.
- Ladders: `level.ladders`.
- `sun.moon` chooses where the moon rises.
- `engine.photograph(width, height)`: a picture of the current view at any size, free of noise.
- Point lights cast shadows, soft with distance: `setLight` needs nothing more. `clearance` leaves out the body of the lantern itself.
- `look.dampness`: wet floors, darker and glossier, with wider puddles.
- Blue hour: after sunset the sky turns deep blue, fills the shadows, and the eye opens. `evening: 0` in the grading keeps the daytime response. `engine.celestial.elevation(hour)` gives the height of the sun.
- Binary files of a level may be gzipped, whatever the web server: the engine recognises them. `download` does the same for your own files.
- A scene can live inside an ordinary page: the image takes the size CSS gives the canvas, the engine rests off screen or when `engine.paused` is set, `engine.dispose()` ends it and gives back the video memory, and `onLost` tells when the graphics card gives up.
- Fingers: a stick under the left thumb, the view under the right. `onStick` tells where to draw the stick, `player.stick` also takes a gamepad.
- Quality adapted to the machine: `quality: 'auto'` lowers the resolution, then the costliest passes, until play is smooth. `engine.measure()` tells how smooth it is.
- `inspectDevice()`, from `photoreal-engine/device`: whether this browser can run the engine, and how strong its graphics card is, before downloading anything.
- Lighter scenes: `textures: 'light'` loads scans of 1024 pixels, about a quarter of the download and of the video memory; `'progressive'` starts with them and brings in the full scans during play. Own packs: `props.light`, made by `tools/lighten.js`.
- Light dances on the walls: the sun, the moon and the flashlight bounce off the water, and the steps of the player ripple through the pattern. It is on for every level with water; `water.shimmer` sets the slope of the waves, 0 turns it off, and the `bounce` hook hides what a deck covers.
- A level grades its image like a photograph: `grading` is now called at every image with the place of the eye, the flashlight and the closed rooms, and can set the exposure, the white balance, the contrast, the tones of the shadows and of the lights, and a whole recipe for the night. `daylight` sets the strength of the sun, the colour of the moon, the mist and the light shafts of an hour.
- The rooms seen from outside have their own exposure, `indoors` in the grading: an open door is no longer a black hole. `look.haze: 0` gives clear air, which only pales towards the sun.
- Real night skies: thousands of faint stars, a few bright ones, hidden by the clouds. By day, whiter clouds on a deeper blue; `sky.sunlit`, `sky.shaded` and `sky.blue` set them.
- The trees of `landscape()` shade themselves: light crosses their leaves from the side the sun is on. Their atlas is twice as fine.
- The body of a lamp shapes its light: `setLight` takes the posts of a storm lantern or the barred window of a stove, and they cast their shadow.
- Damp floors mirror the windows: give the openings in the `windows` hook, and their light stretches on the wet concrete towards the viewer.
- Two waters in one level, `water.pool` and `water.open`: colour, light lost on the way down and back, caustics, silt. `water.depth` makes the bottom of a lake fade where it is deep, sooner at a grazing angle, and each swell of a lake has its own gusts.
- Tinted panes: `glass`. The `canopy` hook puts the shade of a tree on them.
- Recipes `littered_floor`, `cast_iron`, `rope`, `paper` and `wax`; `plain` takes `metal`; scanned props can be thin cloth, and those that move take their grime along and darken at the waterline.
- The player looks at their own body: with the eyes on the floor, the head draws back, the chest comes forward and the hands wait in front of the hips. `player.aim` and `player.autoMove` drive the player for a guided tour or a film.
- New sounds, all synthesised: footsteps on `wood` and `grass`, a heavy door on its rail (`engine.sound.roll`), a thud and a knock heard from where they happen (`engine.sound.play`). In `ambience`: `lapping`, `birds` (an owl at night) and `fires` that crackle. `ambience` can be a function, asked at every image, to follow the place of the player.
- Things float: `floats` makes moving parts drift, turn, bump into each other and move aside when the player wades through, with rings on the water and a knock of wood.
- Moving parts can have lighter versions for the distance (`lighter`), and small ones that never rest can leave the indirect light alone (`light: false`). Those out of view are no longer drawn.
- Repeated objects: `from` and `near` hand over from one version to another by distance, `active` leaves out what cannot be seen from here, moving parts included.
- `level.lamps`: declare candles, lanterns and stoves; the engine lights them at their hour, makes them flicker and casts their shadows. `power` puts one out.
- Materials: `tinted` keeps the vertex colours of repeated objects, for reeds or flowers modelled in several colours.
- `engine.clock`: the hour, the height of the sun and how dark it is.
- Recipe `flame`: tinted `[lamp, 0, 0]` it is a candle, blue at the foot, that sways; tinted `[lamp, 0, glow]` a bed of embers that breathe. Both follow the lamp of that number.
- Sunset glow: `glow` in `daylight` leaves a warm band low in the sky, that stays after the sun has set and lights the walls that face it.
- `water.skyline`: the far bank hides the low sun, which stops glittering on the lake.
- `engine.photograph` takes `{ images, patience }`: seconds given to the light to settle, so that a player who takes a picture does not wait. A photograph is always at full quality, whatever the quality in play.
- `engine.guide(steps)`: a guided tour. The player walks from step to step as in play, footsteps and water included; each step can turn the head, wait, bring an hour, light the flashlight or call your code. `cut` changes the shot, through black if you give a function that darkens the page.
- What the hand can reach: `engine.player.within(points, reach)` finds the lantern to light or the drawer to open.
- Thin roofs and floors: the hooks `probeZone`, `inward`, `underFloor` and `covered` keep the light from leaking through boards and slates thinner than the grid of the indirect light or than the shadow map.
- Lanterns afloat: a lamp that `follows` a moving part, `mooring` for what floats, `copies` of a moving part in a single draw call, `veiled` for a flame behind paper.
- Recipes: `s.glow`, the light a surface gives off, seen the same from a dark room and from outdoors.
- Water: the `threshold` hook blends the pool into the open water where they meet, and the bottom no longer ends on a bright edge when a room is seen from outside.
- `level.scenes`: the scenes a level renders itself, compiled with the rest during the loading.
- Shorter first launch: `tools/programs.js` writes down the programs of a finished game, and `programs` gives that list to the engine, which compiles them from the first second, while the level is still being built.
- Automatic white balance: when a single orange light fills the view, a lantern or a sun at water level, the image catches up part of it, as a camera does, and the shadows find their blue again. `autoBalance` in `grading` sets it.
- Scanned objects: `tools/objects.js` turns `.glb` and `.gltf` models into objects of a level, textures side by side, with lighter versions judged by eye. `Stock` places them. See docs/objects.md and the new Storeroom example.
- `softness` in the body of a lamp: the post a lantern hangs from no longer burns.

### Changed

- The scene is drawn with a single colour output: Chrome on Windows no longer compiles every shader twice on the first load.
- Stained glass is brighter: its own relief no longer darkens it.
- Planar reflections are sharper: each mirror is smoothed over time with its own shift.
- Default tones are darker and closer to a photograph: deeper shadows, less blue, no halo around bright patches, gentler sharpening. A level with its own `grading` keeps its exposure and tint.
- The `flame` recipe burns with the light it surrounds, whichever its number, with a white-hot heart.
- Night has quieter tones: navy shadows that stay readable, warm lamps that keep their colour, thinner mist.
- Outside play, the keyboard belongs to the page: the engine no longer blocks Space, Tab or the arrows.
- Large levels are built faster: merged batches take a sixth of the time.
- A first load is much shorter on Windows: up to six recipes share a program, and depth passes share one, so far fewer programs are compiled. Nothing changes for your recipes.
- Programs are compiled while the scene is built and the images arrive, instead of after.
- Far less work for the processor at each image: everything that shares a material leaves in one draw call. A pool of 1,400 calls goes down to 260. A level describes its world as before.
- `water.absorption` is now `water.pool.sunlight`, `water.pool` is `water.pool.colour`, and `water.uncapped` is `water.open.colour`.
- Sound is louder, now at the level of a film, and footsteps most of all: they were lost behind the wind.
- Stone under water, silt and mossy cobbles have calmer, more neutral colours.
- Penumbras are cleaner where a near and a far obstacle meet: a plank on the ground and the roof above it each keep their own softness.
- Grass and shores under the woods receive the long shade of the crowns, pierced with light.
- Every material reads three textures fewer: the indirect light comes from its compact copy alone. More recipes fit in one program, and rich levels stay under the limit of 16.
- Softer light shafts by day: the shadow of a window bar seen edge-on no longer draws a black line across the image. `daylight.shafts` sets their softness.
- Nights are darker by default, half a stop, and their air is twice as clear: `dust` in `daylight` sets how much of the light the air catches, `bias` in the `night` grading how dark the night is.
- A wall in the shade that fills the view, in broad daylight, is no longer blue and dark when the level sets a `fixed` exposure: the exposure gives in and the white balance follows the shade. `shade` in the grading sets it.
- At night without the flashlight, the walls of a truly black room can be guessed: `givesIn` in the `night` grading. Only the shadows rise that far, `blackRoom`: a patch of moonlight on the floor does not burn.
- The indirect light settles while the materials compile: a game used to open with patches on the walls, which took up to two minutes to fade.
- A small patch of sun lights a whole room evenly. Part of the rays of the indirect light now go straight to the patches the sun draws indoors, through windows, holes and coloured glass: what took a hundred passes now takes one, with the same brightness.
- The indirect light asks far less of the graphics card: each ray is lit in its own pixel, and the rays aimed at the sun are cast again only when it has moved. Four times faster to settle, and 3 ms less per image with the flashlight on a laptop RTX 5070.
- A patch of sun keeps the texture of the floor instead of turning into a flat bright shape: it is taken from the darker of the three exposures that make the image.
- Flames dim little by little from sunset on, as the eye opens, instead of all at once at night.
- Objects keep their full version farther on tall images, and as far as needed in a photograph.
- Stones and other scanned objects are wet a hand above the water they stand in.
- Forests of `landscape()`: needles and shade between the trees instead of a lawn.
- Materials without a film of water no longer carry the reflections of the windows: a little less work per pixel.

### Fixed

- A fill light (negative range) no longer draws a glint on the water.
- Plain walls and floors no longer show diagonal stripes: occlusion and light shafts read the depth of the image pixel by pixel.
- Doors and other moving parts no longer leave a trail behind them.
- A small patch of sun in a plain room no longer leaves blotches on the walls, nor sharp glints on rough surfaces.
- A floor lit by a lamp laid on it no longer looks embossed.
- With `textures: 'progressive'`, no more hitches of 60 to 75 ms while the full scans arrive: images are sent in strips, one per frame.
- Writing `engine.hour` with the value it already has no longer restarts the indirect light.
- Sun shadows follow the plane of what receives them: pebbles keep their shadow under a low sun, and penumbras no longer show a regular weave.
- Flashlight shadows are sharp at the contact and soften with distance.
- What lies under water no longer shines like a wet floor.
- In test mode, the first image no longer raises an OpenGL error for scattered objects.
- The mist stops at the surface of the water, the halo of a lantern at its range, and the sun no longer throws a star through a cloud.
- A texture declared by one recipe no longer turns other materials black when they share a program with it.
- Copies hidden by `active` still cast their shadow.
- Stained glass seen from a room is lit by that room: no more grey veil of sky on it. It no longer receives the light that dances on the walls.
- A lamp no longer tints the metal that touches it.
- No more ghost outline behind the arms of the player when they uncover the scenery.
- A lamp no longer lights the back of the wall it stands behind.
- No ring of sun under a floor when the roof above is pierced, no bright edge on faces almost in line with the sun.
- The first image after loading or after a jump in time has its full light: the level places its lamps, and the water sends back the sun, before the indirect light and the ambient reflection are computed.
- Reflections in puddles and on water no longer stretch into stripes at the edge of the image.
- `engine.photograph` no longer freezes the page while it renders: each image is waited for.
- A game that opens at night no longer stalls at sunrise: the light dancing under the water is compiled with the rest.
- Planks and beams made with `Builder.wood` keep the grain along their length on every side: the sides of a tall piece were stretched.
- Damp floors seen from afar no longer sparkle with white dots under a low sun.
- Automatic quality no longer softens the image for good after a door opens, the hour jumps or a short burst of work: such moments are not judged, and a finer step is tried again later.
- The sun sent back by the water no longer goes through walls and closed doors: the level itself casts shadows in the light that dances. A level with a `bounce` hook keeps its own answer.

## [0.1.0] - 2026-12-26

First version, extracted from the game AfterDusk.

### Added

- `createEngine(level, options)`: a level is a plain object, and the engine takes care of light, image, player and sound.
- Real-time indirect light on a probe grid, updated when the sun moves, a door opens or a wall is carved.
- Full day and night cycle through `engine.hour` and `engine.timeScale`.
- 31 scanned surfaces and the recipe library, with custom recipes and hooks in GLSL.
- Water, planar reflections, dirty glass, distant landscape with a forest, dust and mist.
- First-person player with collisions, an animated body and a flashlight, or a bare camera.
- Benchmark along a camera tour, and image checks without a GPU.
- Two examples: Room and Sundial.
