# Getting started

## 1. Install

The engine is TypeScript source, meant for a [Vite](https://vite.dev) project. Its plugin serves the engine files (scans, character, landscape) under `photoreal/` and copies them into your build.

```sh
npm create vite@latest my-game -- --template vanilla-ts
cd my-game
npm install github:kruker9/photoreal three
npm install --save-dev @types/three
```

```js
// vite.config.js
import photoreal from 'photoreal-engine/vite';

export default {
  base: './',
  plugins: [photoreal()],
  build: { target: 'es2022' },
};
```

Plugin options, to ship only what you use:

| Option      | Default       | Effect                                                                        |
| ----------- | ------------- | ----------------------------------------------------------------------------- |
| `scans`     | all           | names of the scans to copy; `usedScans(level)` returns the ones a level needs |
| `character` | `true`        | copy the player's body (22 MB)                                                |
| `landscape` | `true`        | copy the photographed sky and the trees (10 MB)                               |
| `folder`    | `'photoreal'` | where the files are served                                                    |

## 2. Describe a place

A level is a plain object. Units are metres, y is up, and the player looks towards -z when `yaw` is 0.

```ts
// src/level.ts
import { Builder, type Level } from 'photoreal-engine';

const B = new Builder();
B.box('floor', [-3, -0.2, -4], [3, 0, 4]);
B.box('wall', [-3, 0, -4.3], [3, 3, -4], { solid: true });

export const level: Level = {
  name: 'First level',
  spawn: { position: [0, 0, 3], yaw: 0 },
  hour: 18,
  world: { geos: B.build(), collisions: B.colliders },
  materials: {
    floor: { recipe: 'concrete_floor', albedo: [0.16, 0.13, 0.1] },
    wall: { recipe: 'peeling_wall', albedo: [0.33, 0.28, 0.2] },
  },
  probes: { min: [-3.75, 0.25, -4.75], cell: 0.5, n: [16, 7, 20] },
  shadow: { min: [-4, -0.5, -5], max: [4, 3.5, 5] },
  reflectionProbe: [0, 1.6, 0],
  floor: () => 0,
};
```

- The first argument of `B.box` is a material name. Each name needs an entry in `materials`.
- `recipe` is one of the engine's recipes, or yours. See [materials](materials.md).
- `albedo` is the average colour the indirect light sees. Without it, the surface neither blocks nor bounces indirect light.
- `probes` is the volume where indirect light is computed.

`examples/room/main.ts` is a complete room with a window, `examples/storeroom/main.ts` the same with [scanned objects](objects.md), and `examples/sundial/level.ts` a small game. [Levels](levels.md) covers every field.

## 3. Start

```ts
// src/main.ts
import { createEngine } from 'photoreal-engine';
import { level } from './level';

const engine = await createEngine(level, {
  canvas: document.querySelector('canvas')!,
  onProgress: (label, part) => console.log(label, part),
});
engine.start();
document.body.onclick = () => engine.controls.enter(); // captures the mouse
```

Controls: mouse to look, WASD, ZQSD or arrows to move, Shift to run, C to crouch, Space to jump, F for the flashlight, Escape to leave.

## 4. Make it a game

The engine calls you back; your rules live in your own files.

```ts
const engine = await createEngine(level, {
  canvas,
  onKey: (code) => { if (code === 'KeyE') openDoor(); },
  onFrame: (dt) => rules.update(dt, engine.player.pos),
});

engine.hour = 21;                                         // jump to dusk
engine.timeScale = 60;                                    // one hour per minute
engine.setLight(0, [0, 0.4, 0], [3, 1.4, 0.5], 6);        // light a fire: it casts shadows
engine.movers.get('door')!.place(matrix);                 // move a part; the light follows
engine.editWorld([{ min: [2.9, 0, -1], max: [3.4, 2, 0] }]); // open the light through a wall
engine.settings.lens = 1;                                 // body-camera look
const png = await engine.photograph(3840, 2160);          // a clean 4K picture of the current view
```

`editWorld` changes what the light sees. The visible mesh and the collisions remain yours to update.

`photograph` stops time, lets the light settle and averages 64 images, at full quality whatever the quality in play. For a picture taken by the player, do not make them wait: `engine.photograph(3840, 2160, { images: 24, patience: 3.5 })`. Without a graphics card, a 4K picture can take an hour: try a small size first.
