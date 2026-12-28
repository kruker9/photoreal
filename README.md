# PhotoReal Engine

A photorealistic first-person game engine for the web, on top of [three.js](https://threejs.org). You describe a place; the engine lights it, at any hour of the day, in real time.

[Website](https://photorealengine.com) · [Français](README.fr.md) · [Getting started](docs/getting-started.md) · [Levels](docs/levels.md) · [Materials](docs/materials.md) · [Changelog](CHANGELOG.md)

![An abandoned swimming pool at sunset: the sun comes through tall arched windows, crosses the dust and lights a painted sign that reads PhotoReal Engine](docs/images/pool-sign-sunset-4k.webp)

From noon to midnight, in two places of the game AfterDusk, both built with the engine. Every picture comes from the game itself, and the light is computed live.

**The boathouse.** The sun crosses a wall of stained glass, then paper lanterns drift out onto the lake.

![A boathouse in the evening: the sun through tall stained-glass windows lays rainbow patches across the dusty floor, a blue boat waits at the back](docs/images/boathouse-evening-sun-4k.webp)

| | |
|---|---|
| ![Dusk: rails go down into the water, the doors open onto the lake and its drowned steeple](docs/images/boathouse-afterglow-4k.webp) | ![Night: moonlight through the stained glass, a lantern on the quay, small lights on the lake](docs/images/boathouse-moonlight-4k.webp) |
| ![Blue hour on the lake, below the mountains: a lantern hangs from its post, others drift towards a drowned steeple](docs/images/boathouse-lake-4k.webp) | ![A paper lantern made of sheet music floats on black water that mirrors the windows](docs/images/boathouse-song-lantern-4k.webp) |

**The abandoned pool.** [Walk through it in your browser](https://photorealengine.com), light the lanterns and move the sun.

| | |
|---|---|
| ![The same view at night: moonlight from the windows, the sign lit by a single lamp](docs/images/pool-sign-night-4k.webp) | ![A storm lantern on the broken tiles of the deep end](docs/images/pool-lantern-4k.webp) |
| ![Moving light under the green water](docs/images/pool-green-water-4k.webp) | ![The edge of the pool by lantern light](docs/images/pool-edge-night-4k.webp) |

## What it does

- **Real-time indirect light.** A grid of probes casts rays on the GPU and relights itself every frame, over several bounces. Nothing is precomputed: move the sun, open a door or carve a wall, and the light follows.
- **Ray tracing on RTX cards.** In the desktop application, the dedicated cores of the graphics card find the light of every pixel: what a window sends across a floor, the shade under a table, what a damp floor mirrors, the exact shadow of a lantern. Without such a card, or when it cannot keep up, the engine lights the scene with its probes, on its own. See [Ray tracing](docs/ray-tracing.md).
- **Any hour of the day.** Set `engine.hour` and the sun, moon, sky, shadows, mist and colour grading all change together. Nights have their stars, their navy shadows and lamps that keep their colour.
- **Lanterns, candles and stoves.** `level.lamps` declares them: they light up at their hour, flicker, and cast soft shadows, their own body included.
- **Scanned materials.** 31 photographed surfaces and a library of recipes (peeling plaster, aggregate concrete, wood, rust, mossy stone…), with wear, damp, dust and puddles. You can write your own recipe in a few lines of GLSL.
- **Scanned objects.** One command turns `.glb` and `.gltf` models into objects of a level: textures side by side, and lighter versions for the distance, judged by eye so that no handle ever vanishes. See [Objects](docs/objects.md).
- **Water and reflections.** Swell, crisp glints, planar mirrors for water and wet floors, light that dances on the walls, and things that float, drift and knock into each other.
- **A photographic image.** A preset develops any level like a good photograph, from dawn to night: a room and what its door shows each keep their own exposure, as the eye does. Then temporal smoothing, ambient occlusion, light shafts, bloom, local exposure, automatic white balance, grading, grain, optional lens distortion. `engine.photograph()` takes a clean 4K picture.
- **A player with a body.** Walking, running, crouching, stairs, collisions, a flashlight with real shadows, and an animated body that appears in shadows and reflections. Or a bare camera if you prefer.
- **Synthesised sound.** Footsteps by surface, wind, drips, birds, fires, creaks, room echo. No audio file.
- **On a computer.** One command opens a finished game in its own window, another makes the Windows application, with nothing to install for the player. See [On a computer](docs/desktop.md).
- **Short waits.** The programs of a finished game are compiled ahead, light textures come first, and the light settles while the rest loads.

The engine knows nothing about your game: its rules, its story and its interface stay on your side.

## Where it is going

PhotoReal Engine is meant to become a complete game engine, not only a renderer. Everything above exists today. These parts are planned, and none of them is in the engine yet:

- **A core without an image**, that a game server can run too: a fixed time step, entities, and a single way of moving and colliding for the player and the server.
- **Multiplayer**: a server that decides, and players kept in step with it.
- **General physics**, beyond the collisions of the player and the things that float.
- **Characters** other than the player.
- **Large worlds**, loaded around the player as they move.

The [changelog](CHANGELOG.md) says when each of them arrives.

## Quick start

You need Node 22.12 or later.

```sh
git clone https://github.com/kruker9/photoreal
cd photoreal
npm install
npm run desktop
```

The examples open in the desktop application, which is how the engine is tried, measured and tested. `npm run dev` shows them in a browser instead, and follows the changes of the code as you write it.

Open **Room**, the smallest complete level, **Storeroom**, the same with scanned objects, **Sundial**, a small game where you move the sun, or **Embed**, a scene inside an ordinary page.

To use the engine in your own Vite project:

```sh
npm install github:kruker9/photoreal three
```

To stay on one version, add its tag, for example `github:kruker9/photoreal#v0.3.1`. The [releases](https://github.com/kruker9/photoreal/releases) list them all.

```js
// vite.config.js
import photoreal from 'photoreal-engine/vite';
export default { plugins: [photoreal()], build: { target: 'es2022' } };
```

```ts
import { createEngine } from 'photoreal-engine';
import { level } from './level';

const engine = await createEngine(level, { canvas: document.querySelector('canvas')! });
engine.start();
document.body.onclick = () => engine.controls.enter();
engine.hour = 18.5; // sunset
```

### Make the application

```sh
npm install --save-dev electron @electron/packager
npx vite build
npx photoreal-desktop run dist     # try it
npx photoreal-desktop build dist   # make the Windows application, in desktop/
```

The folder in `desktop/` is complete: copy it to any computer with Windows and start the game. [On a computer](docs/desktop.md) covers the name, the options and the tests.

### With or without an RTX card

There is nothing to choose and nothing to install. When the application starts, it asks the graphics card whether it can trace rays:

| The player has | What lights the scene |
|---|---|
| a card with ray tracing cores (NVIDIA RTX, AMD Radeon RX 6000 or later, Intel Arc) | rays for every pixel, over the light of the probes |
| the same card, too slow for this game | the probes, after a few seconds of automatic quality |
| any other card | the probes |
| a browser | the probes: a web page has no access to these cores |

The probes are the indirect light the engine has always had, so a game looks right everywhere, and nothing in a level is written twice. The program that casts the rays comes with the package of each [release](https://github.com/kruker9/photoreal/releases); `npm run native` builds it from its source, in [native/](native). [Ray tracing](docs/ray-tracing.md) explains how it works, what a level should know, and how to measure it.

### Go further

[Getting started](docs/getting-started.md) builds a first level step by step. [In a web page](docs/web-page.md) shows how to embed a scene in a site, with a light download and automatic quality.

## Working with an AI assistant

The engine is written to be used by people and by coding assistants alike. [AGENTS.md](AGENTS.md) gives any assistant the map of the code, the rules and the checks to run. [llms.txt](llms.txt) lists the documentation.

## Current limits

Until version 1.0, the API can still change between minor versions, and the changelog says how.

- One level at a time, with no streaming of large maps yet.
- Up to 8 point lights. They cast soft shadows and take part in the indirect light.
- Player collisions only, no general physics.
- No animated characters other than the player.
- No editor: levels are written in code.
- Checked in the desktop application on Windows, and in Chrome. Phones have not been tried.

## Origin and licence

PhotoReal Engine was built for AfterDusk, a survival game in development, and now stands on its own.

Copyright © 2026 Rayan Desfossez. The code is under the [GNU General Public License, version 3 or later](LICENSE): you can use, study and change it, and a game distributed with it must publish its source under the same licence. For other terms, open an issue.

The scans, sky, trees and character come from CC0 sources, listed in [CREDITS.md](CREDITS.md).
