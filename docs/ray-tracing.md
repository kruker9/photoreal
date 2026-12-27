# Ray tracing

In the [desktop application](desktop.md), on a graphics card with ray tracing cores, the engine finds the indirect light of every pixel with rays. Everywhere else, a grid of probes does it, one probe every half metre or so. A game changes nothing: the engine picks the best the computer can hold.

## What it changes

The probes know how much light crosses a room. They do not know what happens between two of them: under a table, behind a chair, along a skirting board. Rays do, because each pixel looks around itself:

- the shade gathers under and behind objects, the scanned ones included;
- the sun that lands on a floor lights the wall beside it with its shape and its colours;
- a thin wall no longer lets a little light through;
- polished and damp surfaces mirror what really stands around them, and an object hides the window behind it, where the engine otherwise uses one picture of the whole level;
- lamps, candles and fires cast exact shadows, sharp where an object touches the floor and softer further on;
- the relief of a wall or a floor turns towards the side its light comes from, pixel by pixel.

Puddles, water, the air and the shadows of the sun and of the flashlight are drawn as without rays: their maps follow what they light closely enough.

## When it is on

`createEngine` starts the rays when all of this is true:

1. the game runs in the desktop application;
2. the graphics card has ray tracing cores and a Vulkan driver;
3. the lighting is `'realtime'`, which is the default;
4. the option `rtx` is not `'off'`.

With `quality: 'auto'`, the resolution goes down first. If the card still cannot hold 60 images per second, the engine gives up the rays, takes back its full resolution, and goes on with the probes. It also does so if the program that casts the rays stops: the image never does.

```ts
engine.rtx; // null: no rays on this computer
engine.rtx?.failed; // why they stopped, null as long as they work
engine.rtx?.cost; // milliseconds of the last pass on the graphics card
engine.rtx?.share; // share of the graphics card they may take, 0.35 by default
```

To compare, start the application with `--rtx=off`, or pass `rtx: 'off'` to `createEngine`.

## What a level should know

- **A material without `albedo` is invisible to the rays**, as it is to the probes. Repeated objects are seen when they cast a shadow (`shadow: true`) and give their `mean` colour.
- **`shadow: false` still means that the level answers for that shadow** in `sunFilter`. The rays that go to the sun or to a lamp pass through these materials.
- **A texture the level draws itself**, with a render target, and reads in a hook must say when it has been drawn again: `target.texture.needsUpdate = true`. The rays then take a new copy.
- **The hooks run twice**, once in WebGL and once in Vulkan. Keep them to what both know: `float`, `int`, `vec`, `ivec` and `mat4` uniforms, `sampler2D` textures.

## How it works

A web page cannot reach the ray tracing cores. The application therefore starts a small program written in Rust, [native/](../native), beside the page. It knows nothing of light or images: it holds buffers, textures and triangles, runs the programs it is given, and sends the result back. The page talks to it on the local network of the computer, on a port that changes every time, with a key drawn at each start: a WebSocket takes the work, and a worker of the page fetches the results.

The light itself is written once, in the GLSL of the engine and of the level. `src/render/rtx/` adds the passes:

| Pass | Role |
|---|---|
| `patches`, `sums` | where the sun enters: rays leave from the sun, so that the others can aim at what they light |
| `learn` | each cell of the grid of the probes remembers from which directions its light comes |
| `gather` | for each pixel, one ray drawn from that memory or at random, and one towards the sun that enters, one towards what the surface mirrors and one towards a lamp; the light further away comes from the probes |
| `remember` | adds this image to the previous ones, found again where they showed the same place, and forgets them where the light has changed |
| `doubt`, `smooth` | averages the pixels of a same surface, wider where the result is still uncertain |
| `send` | light and where it comes from, reflection, shadow of the lamps, depth and normal, sixteen bytes a pixel |

The rays work at half the resolution of the image, beside it and less often. Their work is cut into parts, one at each image, that take about a third of its time: no image waits longer than the others. The image takes the latest result and finds the light of a pixel by its place in the world, so it never waits. Where nothing matches, at the edge of a sudden turn, the probes answer.

## Build and test the program

The package of a [release](https://github.com/kruker9/photoreal/releases) holds the program for Windows. From the repository, you need [Rust](https://rustup.rs):

```sh
npm run native           # for this computer; `npm run desktop` then uses it
npm run native:windows   # for Windows, from Linux: rustup target add x86_64-pc-windows-gnu, and the package mingw-w64
npm run test:rays        # the light of the storeroom, with rays and with probes
```

The test needs no graphics card: Mesa traces rays on the processor (`mesa-vulkan-drivers` on Debian and Ubuntu). `PHOTOREAL_RTX_SOFTWARE=1` allows such a driver, which a game never uses, and `PHOTOREAL_RTX` gives another path to the program.
