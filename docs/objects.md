# Scanned objects

A chair, a radio, a fern: real objects make a place believable, and libraries such as [Poly Haven](https://polyhaven.com/models) give them away. The engine takes them as `.glb` or `.gltf` files. The example is `examples/storeroom/main.ts`.

## Prepare them

```sh
npm install --save-dev sharp meshoptimizer @gltf-transform/core @gltf-transform/extensions
node node_modules/photoreal-engine/tools/objects.js models public/objects
```

`models` is a folder, or a list of files. The command writes the models in `public/objects.bin`, their textures in `objects0.bin`, `objects1.bin`…, the same textures at half size in `objects0-light.bin`…, and prints the line to paste in the level.

- An object takes the name of its file. `--split` makes one object of each top node of a file, named `file/node`: use it for a file that holds three ferns side by side.
- The size of a texture follows the size of the object, 1,600 pixels per metre. `--detail 0.5` halves it. A layer of 2048 pixels weighs 45 MB of video memory: count them.
- **Lighter versions are judged by eye.** Each object is drawn under four angles at the size it has on screen when a lighter version takes over, and the lightest one whose outline and colours do not change is kept. A thin wall or a handle never vanishes, and an object that cannot be simplified is left alone.
- An object made mostly of cut-out leaves is treated as a plant.
- Some models store a map of roughness alone where the metal is expected. The command notices it, says so, and takes the metal as 0. A rock read as metal is black in the shade, and no light can mend it.

Models are expected in metres, with y upwards, as the glTF format asks.

## Place them

```ts
import { Builder, loadPieces, Stock } from 'photoreal-engine';

const stock = new Stock(await loadPieces('./objects.bin'), builder.collide);
stock.put('chair', 1.2, 0, -3, 0.4);                     // name, x, floor, z, turn in radians
const top = stock.put('crate', 2, 0, -1, 1.6, { d: 0.6 }); // d: dust, 0 to 1
stock.put('can', 2.1, top, -0.9);                        // put() returns the height of the top

const level: Level = {
  world: { geos: builder.build(), instances: stock.build(), collisions: builder.colliders },
  materials: { prop: { recipe: 'prop' }, plant: { recipe: 'foliage' } },
  props: { layers: 3, pack: (k) => `./objects${k}.bin`, light: (k) => `./objects${k}-light.bin` },
  // …
};
```

`put` lowers the object until it touches the floor, whatever its tilt. Options: `rx`, `rz` tilt, `s` scale, `d` dust, `k` tint, `sink` how deep it goes into the ground, `raw` to hang it by its origin, `hit` to stop the player or not. The materials must be called `prop` and `plant`; leave out the one you do not use.

## Make them belong

- Dust and grime come from the engine, and tie together objects that were scanned apart: give `d` to everything, less to what someone still uses.
- Nothing stands perfectly square. Turn each object by a few degrees, and lay one on another.
- Three objects that tell a story are worth thirty scattered ones.
