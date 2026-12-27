# Guide for coding assistants

PhotoReal Engine is a photorealistic first-person game engine for the web (TypeScript, three.js, WebGL 2). The README lists what exists and what is planned. This file is for any assistant, whatever the model, and for people who want the short version.

## Two different jobs

**You are making a game with the engine.** Write a `Level`, call `createEngine`, and keep rules, story and interface in the game. Do not edit the copy of the engine your game installs: what is missing is added to the engine itself, then used from a new version. Read [docs/getting-started.md](docs/getting-started.md), then [docs/levels.md](docs/levels.md) and [docs/materials.md](docs/materials.md). Start from `examples/room/main.ts` and look at `examples/sundial/level.ts` for custom materials, a moving door and a game rule.

**You are changing the engine.** Read the rest of this file.

## Engine or game?

Before writing anything for a game, ask: *could another photorealistic game use it?* If so, it belongs here, even when a single game needs it today. A door that slides, a way to synchronise players, a better skin are engine work. A story, a loot table, the strength of an enemy are game work. When a need has both, the mechanism goes in the engine and the values in the game.

The order is always the same: propose, build in the engine, publish a version, then use that version in the game. Never copy engine code into a game.

## Commands

```sh
npm install
npm run dev      # examples, with hot reload
npm run desktop  # examples, in the desktop application
npm run check    # types
npm run format   # prettier
npm test         # behaviour, and what each folder may import
npm run build    # examples into dist/
npm run test:image   # draws the examples in the desktop application and compares them; a minute, no graphics card needed
npm run native   # the program that casts rays; needs Rust
npm run test:rays    # its light against that of the probes; half a minute, needs mesa-vulkan-drivers without a graphics card
```

Run `check`, `format` and `test` before every commit, `test:image` when the image may have changed, and `test:rays` when the light or `native/` may have. Working on the engine takes Node 22.

## Map

| Path | Role |
|---|---|
| `src/level.ts` | the contract between a game and the engine; start here |
| `src/engine.ts` | `createEngine` and the `Engine` class: loading, frame loop, public controls |
| `src/render/rtgi.ts` | real-time indirect light: probe grid, ray tracing in fragment shaders |
| `src/render/rtx/` | the same light found by rays for each pixel, on RTX cards: `rays` (the whole, and what the materials read), `programs` (its passes), `block` and `copies` (uniforms and textures handed over), `link` (the connection). See [docs/ray-tracing.md](docs/ray-tracing.md) |
| `native/` | the Rust program that runs these passes on the ray tracing cores. It knows nothing of light: that stays in GLSL, in `src` |
| `src/render/pipeline.ts` | screen passes, from raw scene to final image; `Settings` |
| `src/render/stage.ts` | everything that gets drawn: zones, movers, water, panes |
| `src/render/batching.ts` | one draw call per material: fixed zones, and copies read from a texture by the vertices |
| `src/render/{shadows,lamps,flames,reflections,hour,celestial,landscape,dust,crowd}.ts` | one subject each |
| `src/render/glsl/` | shared GLSL: `library` (light, sky, shadows, water), `hooks` (what the level supplies), `material`, `vertex`, `water` |
| `src/materials/` | `recipes` (library), `toolbox` (GLSL helpers for recipes), `compiler` (recipe + settings → shader, several recipes per program), `cases` (keeps the recipes of one program apart), `weather` (rain, lichens and moss over any recipe) |
| `src/{device,quality,pacer}.ts` | what the machine can do: check before loading, automatic quality, frame pacing |
| `src/geometry/` | `builder` (the public modelling helper), batching, scanned pieces, `forest` (what trees hide from each other) |
| `src/floats.ts` | what drifts on the water |
| `src/player/`, `src/sound/` | movement, body, flashlight, controls, guided tour; synthesised sound |
| `tools/` | `vite.js`: plugin that serves and copies `assets`; `objects.js`: scanned objects from .glb and .gltf models, with the lighter versions of `lighter.js`; `lighten.js`: light scans, compressed models; `programs.js`: list of the programs of a game, compiled ahead by `src/materials/prepared.ts` |
| `tools/desktop.js`, `tools/window/` | the `photoreal-desktop` command, and the Electron window it opens or packages; `src/desktop.ts` is what the game sees of it |
| `tests/` | `boundaries` (who may import what), one file per subject, and `image` with its references in `image.json` |
| `.github/release.js` | publishes the version of `package.json`, with its notes from the changelog |
| `assets/light/` | made from `assets/scans` and `assets/character` by `lighten.js`: never edit, make again |

## Rules

1. **The engine knows no game.** No place, story or rule in `src`. If a level needs something special, add a hook, a setting or a recipe with a neutral default. A place-specific constant in `src` is a bug.
2. **What a server runs knows no image.** The folders `core`, `world`, `physics` and `net`, still to come, are shared by the player and the server: no three.js, no browser, nothing from the other folders. The image may use them, never the reverse. `tests/boundaries.test.ts` checks this rule and the previous one.
3. **There are no three.js lights.** A `PointLight` or a `MeshStandardMaterial` will not be lit. Light comes from shared uniforms, and every surface goes through `src/render/glsl/material.ts`.
4. **Every light source must reach the indirect light**, that of the probes (`rtgi.ts`) and that of the rays (`rtx/programs.ts`), as well as surfaces, water and air.
5. **Defaults keep existing levels unchanged.** Adding an option must not alter an image that does not use it.
6. **English** names and comments. Comments say why, with units. No dead code, no unused option.
7. **Measure before claiming.** Compare images before and after with `test: true`, and speed with `runBenchmark()` on a real GPU, both in the desktop application rather than a browser.

## Traps

- GLSL lives in template strings: no backticks in shader comments.
- `S_<scan>` in a recipe is replaced by a layer number, and makes the engine load that scan.
- The uniforms of all materials are shared objects. Change `.value`, never replace the entry.
- A software renderer (`--use-angle=swiftshader`) has an 8192-pixel texture limit and is slow: pass `rays: 48`.
- With `test: true`, random draws are not seeded for you. Replace `Math.random` in the page if you need images identical to the pixel.
- An isolated mesh costs a draw call in every pass. Fixed geometry goes through `Batching.zones`, repeated objects through `Copies`.
- Shader errors are silent by default. Pass `checkShaders: true` (implied by `test`).

## Checking an image without a GPU

`createEngine(level, { test: true })` creates the engine without a loop or sound. Then drive it from the page:

```js
engine.hour = 18;
engine.player.pos.set(1.8, 0, 3);
engine.player.setLook(0.45, -0.05);
engine.player.update(0.0005, engine.camera);
engine.cutCamera();
for (let i = 0; i < 8; i++) engine.render(1 / 60, 640, 360); // temporal smoothing needs a few frames
```

Lighting is flat by default in this mode. Pass `lighting: 'realtime'` to include the indirect light.

## Outside tools

Before making or fetching an object, a movement, a place, a sky, a material formula or a clip, look up the task in [docs/tools.md](docs/tools.md). It names the best tool for it, those already rejected, and the checks any new one must pass. Two skills are installed in `.agents/skills`: `frame-capture` (clips of the examples, before and after) and `site-check` (pages that embed a scene). Neither replaces `test:image` or a measure in the desktop application.

## When is it finished?

A change is finished when it has a test, its place in `docs/`, a line in the changelog, and, for a new feature, an example that has nothing to do with the game that asked for it.

## Commits, versions, changelog

- `main` only moves through pull requests whose checks pass.

- [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `perf:`, `docs:`, `refactor:`, `chore:`. One subject per commit.
- Each visible change adds a line under *Unreleased* in [CHANGELOG.md](CHANGELOG.md), written for someone who makes a game.
- [Semantic versioning](https://semver.org). Before 1.0, a breaking change raises the minor version and the changelog says how to adapt.
- To publish, write the version in `package.json` (`npm version <x.y.z> --no-git-tag-version`) and its section in the changelog, in a commit `chore: release x.y.z`. Once on `main`, the Check workflow adds the tag, the notes and the package on GitHub.
