# Performance

## Measuring

Give the level a `tour`, then call `engine.runBenchmark()`. The camera follows the stops, four seconds each, and the report gives frames per second, the 99th percentile and the GPU time.

```ts
tour: [{ name: 'Entrance', hour: 18, from: [0, 0, 3], to: [0, 0, -3], yaw: [0, 0.4], pitch: -0.05 }],
```

- Keep a single 3D page open, and let the machine settle first.
- Compare versions in alternation (A, B, A, B): laptops change their clock speeds.
- Do not count `requestAnimationFrame` calls. The engine skips frames while the GPU is behind, and those calls still fire.

## Settings

`engine.settings` can change at any time. `scale` has the most effect: it is the share of the pixels drawn along each side. The image is then rebuilt at the size of the screen from the images before it, so 0.67 looks almost like 1 for less than half the pixels. `reflections`, `air` and `occlusion` switch whole passes. `engine.resolution` sets the output width.

`quality: 'auto'` adjusts all this to the machine: see [In a web page](web-page.md).

At creation, `rays` sets the rays per probe (192) and `textures` the scans to load ('full', 'light', 'progressive').

## Where time goes

- Triangles cost about 0.6 ms per million on a laptop RTX 5070. Provide lighter versions (`lod`) for repeated objects.
- Planar mirrors draw the scene again. List only the cells that matter in `mirrors`, and say when they are out of sight.
- Indirect light costs the same whatever the number of triangles on screen. It depends on the number of probes relit per frame.

## The first launch

Shaders compile on first launch, then the browser keeps them. On Windows this takes longer than all the rest: one or two seconds for each program that draws a scene, whatever the graphics card.

The engine compiles in parallel, while the scene is built and the images arrive. It can start sooner, from the first second, if you give it the list of the programs of your game:

```
npm run build && npx vite preview &
node node_modules/photoreal-engine/tools/programs.js http://localhost:4173/ dist/programs.bin
```

```ts
createEngine(level, { canvas, programs: './programs.bin' });
```

- The tool opens the built game in Chrome, without a graphics card and without drawing anything, and writes the list next to it. It takes less than a minute.
- Run it again after every build. A list that no longer matches is ignored, with a warning in the console: the game still starts, no faster than without it.
- One list per level, if a page can open several. Record each one at its own address.
- It serves browsers built on Chromium. The others ignore it.

Fewer materials help just as much: up to six recipes share a program, so a level that uses 12 recipes on ordinary surfaces compiles far less than one with 30.
