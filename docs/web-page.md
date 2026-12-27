# In a web page

A scene can live inside an ordinary page, next to text and pictures. `examples/embed` is a complete page; this is what it relies on.

```ts
import { inspectDevice } from 'photoreal-engine/device'; // a few hundred bytes, without the engine

const device = inspectDevice();
if (device.ok) button.onclick = async () => {
  const { createEngine } = await import('photoreal-engine'); // downloaded on the click
  const engine = await createEngine(level, {
    canvas,
    textures: device.modest ? 'light' : 'progressive',
    quality: 'auto',
    onLost: showPictures,
  });
  engine.start();
  const { smooth } = await engine.measure(); // three seconds at full speed, behind your loading screen
  if (!smooth) showPictures();
  else playButton.onclick = () => engine.controls.enter();
};
```

## Size and rest

- The image takes the size CSS gives the canvas, and follows it. A canvas without a CSS size fills the window.
- Outside play, the engine leaves the keyboard, the wheel and the fingers to the page.
- It rests while the canvas is off screen. `engine.paused = true` makes it rest whenever you want.
- `engine.dispose()` ends everything and gives back the video memory. The canvas cannot be used again: remove it and create another one.

## Weight

- `textures: 'light'` loads scans of 1024 pixels: about a quarter of the download and of the video memory. `'progressive'` starts with them and brings in the full scans during play.
- Only the scans used by the level are downloaded. Without the player's body (`character: false`), the download loses another 7 MB in light mode.
- Your own files: `node node_modules/photoreal-engine/tools/lighten.js gzip props.bin` compresses models without loss, and `lighten.js scans props0.bin props0-light.bin` makes light scans, to give in `props.light`.
- The Vite plugin copies every scan into the build. Give it `scans: usedScans(level)` and the same `textures` as `createEngine` to keep the folder small.

An abandoned swimming pool with 19 scans, 16 scanned props and the body weighs 84 MB in full, and 23 MB in light mode.

## Quality

With `quality: 'auto'`, the engine starts from your `settings` and lowers the resolution, then the costliest passes, until the machine holds 60 images per second. It decides within a few seconds, then rarely changes. `engine.quality.latest` holds the latest measure, `engine.quality.step` goes from 0 (everything) to 7 (lightest).

Browsers other than Chrome do not tell how busy the graphics card is. There, the engine lowers the quality when needed but does not raise it again.

## Touch

During play, the left half of the canvas is a stick that starts where the finger lands, and the right half looks around. Pushing the stick all the way runs. Draw the stick with `onStick`. This works in tests with simulated fingers; the engine has not been tried on real phones.
