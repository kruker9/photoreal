# Outside tools

Other projects do some things better than this engine or its tools. This page says which one to use for which task, and how to make sure it is worth it. It is for people and for any coding assistant.

None of them is needed to use the engine, and none ends up in a game: only what they produce does.

## Which tool for which task

| Task | Use | Status |
|---|---|---|
| A real object: rock, furniture, plant, debris | a scan, from [Poly Haven](https://polyhaven.com/models) or [ambientCG](https://ambientcg.com), through [`tools/objects.js`](objects.md) | always the first choice |
| An object no scan covers, or many different ones seen from afar | [Infinigen](#infinigen) | on demand |
| A place that exists: relief, roads, outlines of buildings | [Blosm](#blosm) | on demand |
| The movement of an animal | [Mesh2Motion](#mesh2motion) | on demand, in a browser |
| The formulas of a material: metal, cloth, varnish, skin | [Filament](#filament) | reference, to read |
| Sky, haze over kilometres, clouds with volume | [three-geospatial](#three-geospatial) | reference, to port |
| An image to compare the lighting with | Cycles, in [Blender](https://www.blender.org) | on demand |
| A short clip of an example, a before and after | the skill [`frame-capture`](#the-two-skills) | installed |
| A web page that embeds a scene | the skill [`site-check`](#the-two-skills) | installed |

## Before using one

1. **Read the licence** of the code, of the data that comes with it, and of what it produces. The engine is under GPL-3.0-or-later: MIT, BSD and Apache-2.0 code can join it with its notice, code or models for non-commercial use cannot. Credit goes in [CREDITS.md](../CREDITS.md).
2. **Read what it runs** before installing it, scripts included. Write down the version, and install that one. Large tools go outside this folder.
3. **Try it on one thing**, not on a whole level.
4. **Compare in the engine**, next to what we already have: same place, same light, same distance, with `test: true`. A nice picture in the tool proves nothing. Keep the new one only if it looks better, or as good for less.
5. **Count the cost**: triangles, texture layers, download, and `runBenchmark()` on a real graphics card in the desktop application. See [Performance](performance.md).
6. **Leave no strings.** The game must work without the tool, and the command that made a file is written beside it, so that anyone can make it again.
7. **Write the verdict here**, good or bad, with the version and the month, so that nobody starts over.

## The two skills

A skill is a written method with its scripts, which an assistant reads when the task calls for it. A person can run the scripts just as well. They live in `.agents/skills`; `.claude/skills` only holds links to them. Both come from [Open 3D Skills](https://github.com/Moh4696/open-3d-skills) (MIT), at the commit written in `skills-lock.json`.

They need Python 3.9 or later, `pip install playwright pillow`, `python -m playwright install chromium`, and `ffmpeg`.

```sh
npm run build
python .agents/skills/frame-capture/scripts/serve.py dist --port 8000

# in another terminal: two seconds of an example, one exact image at a time
python .agents/skills/frame-capture/scripts/record.py http://127.0.0.1:8000/sundial/ after.mp4 \
  --seconds 2 --fps 30 --size 1280x720 --ready "performance.getEntriesByName('photoreal:ready').length"

# two clips side by side, with their names
python .agents/skills/frame-capture/scripts/compare.py before.mp4 after.mp4 both.mp4 --labels Before After --layout side

# a page at the size of a computer and of a phone: errors, empty canvas, overflow
python .agents/skills/site-check/scripts/check.py http://127.0.0.1:8000/embed/ --browser chromium --widths 1440,390 --out shots
```

- They run in a browser: no rays, no sound, no measure of speed that counts. `test:image` and the [desktop application](desktop.md) remain the judges of the engine.
- Without `--ready`, `frame-capture` films the loading screen.
- The scripts fail quietly on an ugly image. Open the clip and the contact sheet before saying it works.
- To move to a later version: `npx skills update`, read the difference as you would review code, run the commands above, then commit it with `skills-lock.json`.

The other skills of that collection stay out. `threejs-scene` relies on three.js lights and its own screen passes, which this engine does not have; the others make films of web pages.

## Infinigen

[Infinigen](https://github.com/princeton-vl/infinigen) (BSD-3-Clause) grows rocks, plants and furniture from rules, never twice the same. Tried in December 2026, version 1.27.0: a boulder takes less than a minute. In the engine, at the same spot and in the same light as a scanned one, it shows a single colour and a coarser relief: the scan wins easily. Ferns and grass look like plastic. From afar, rocks and bushes hold.

So: scans first. Infinigen for a shape no scan has, or for variety in the distance.

```sh
python3.11 -m venv .venv && .venv/bin/pip install "infinigen[infinigen1]==1.27.0"   # Linux
.venv/bin/python -m infinigen_examples.generate_individual_assets -o out -f BoulderFactory -n 1 --save_blend --render none
```

Its materials are calculations of Blender, which a `.glb` cannot hold. In Blender: make a light copy of the object (12,000 triangles is plenty for a rock), unwrap it, bake colour, roughness and relief from the full one to the copy, export as `.glb`, then `tools/objects.js`. A plant made of thousands of separate leaves cannot be made lighter this way.

- The package lacks the lists it reads at start: copy `tests/infinigen/assets` from its repository into `site-packages/../tests/infinigen/assets`.
- It ends with a crash of Blender after the files are written. Judge by the files.

## Blosm

[Blosm](https://github.com/vvoovv/blosm) (GPL-3.0, 2.9.0, in the `release` branch) is an add-on for Blender 4.5 or later that builds a real place: relief every 30 metres, roads, outlines and roofs of buildings from OpenStreetMap. It gives the layout. Walls, windows and ground then need the materials of the engine. Read in December 2026, not tried yet.

- OpenStreetMap data asks for a visible credit, « © OpenStreetMap contributors », and a database made from it stays under the [ODbL](https://www.openstreetmap.org/copyright).
- **Never its Google 3D Tiles, nor satellite pictures.** [Google forbids](https://developers.google.com/maps/documentation/tile/policies) storing them and building anything from them.

## Mesh2Motion

[Mesh2Motion](https://app.mesh2motion.org) (MIT, its models and movements CC0) puts a skeleton in a model and gives it movements, in the browser. In December 2026: 21 movements for a fox, 14 for a horse, 9 for a bird.

Take the skeletons and the movements, never the models: 1,000 to 7,000 triangles, drawn like a cartoon. Its movements for humans are those of a small game too.

## Filament

[Filament](https://github.com/google/filament) (Apache-2.0) is not a tool to install here: it is another rendering engine. Its [documentation](https://google.github.io/filament/Filament.html) and `shaders/src` are the reference for the behaviour of real materials: loss of light in rough metals, cloth, varnish, skin.

Before adding or correcting a formula in `src/render/glsl`, read theirs. If code is taken over, keep its notice and credit it. A correction changes every level: it needs `test:image`, and images before and after.

## three-geospatial

[three-geospatial](https://github.com/takram-design-engineering/three-geospatial) (MIT) draws the sky, the haze and clouds with volume, from measured physics. Tried in December 2026 with three.js 0.188, `@takram/three-atmosphere` 0.19.1 and `@takram/three-clouds` 0.7.6: no error, and a very convincing sky, in the morning as at sunset.

It is not a dependency, for three reasons: it needs `postprocessing`, which refuses three.js 0.188; it brings its own screen passes and three.js lights; and its authors are rewriting it for WebGPU. If the engine needs such a sky, port the shaders into its own, with their notice, and measure clouds on a real graphics card before anything else.

## Tried or read, not kept

| Tool | Why |
|---|---|
| [MoonRay](https://github.com/openmoonray/openmoonray) (Apache-2.0) | a renderer for films, on Linux and macOS only, to compile yourself. Cycles gives the same reference image, on any system |
| [Dream Textures](https://github.com/carson-katri/dream-textures) (GPL-3.0) | generated textures without relief or roughness, tied to a version of PyTorch that ignores recent graphics cards. Scans are better |
| [Cinematic Skill](https://github.com/Moh4696/cinematic-skill) (MIT) | films told by a voice over photographs: nothing for an engine |
