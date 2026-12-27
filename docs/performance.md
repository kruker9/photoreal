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

`engine.settings` can change at any time. `scale` has the most effect: 0.62 is fast, 1 is native. `reflections`, `air` and `occlusion` switch whole passes. `engine.resolution` sets the output width.

`quality: 'auto'` adjusts all this to the machine: see [In a web page](web-page.md).

At creation, `rays` sets the rays per probe (192) and `textures` the scans to load ('full', 'light', 'progressive').

## Where time goes

- Triangles cost about 0.6 ms per million on a laptop RTX 5070. Provide lighter versions (`lod`) for repeated objects.
- Planar mirrors draw the scene again. List only the cells that matter in `mirrors`, and say when they are out of sight.
- Indirect light costs the same whatever the number of triangles on screen. It depends on the number of probes relit per frame.
- Shaders compile on first launch, for several seconds. The browser then caches them.
