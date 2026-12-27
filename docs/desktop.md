# On a computer

A game made with the engine also runs as an application, in its own window and without a browser. The application holds [Electron](https://www.electronjs.org), so every player gets the same version of the graphics code, and the strongest of the two graphics cards of a laptop.

This is also where a game is best tried and measured: a browser changes under you, and shares the card with its other tabs.

## Prepare the game

```sh
npm install --save-dev electron @electron/packager
```

The application shows the built game, so its links must be relative: keep `base: './'` in `vite.config.js`.

Its name and version come from the `package.json` of the game:

```json
{
  "name": "my-game",
  "productName": "My Game",
  "version": "0.1.0",
  "scripts": {
    "desktop": "vite build && photoreal-desktop run dist",
    "desktop:build": "vite build && photoreal-desktop build dist"
  }
}
```

## Try it

```sh
npm run desktop
```

| Option | Effect |
|---|---|
| `--page=index.html?level=2` | the page to open, with its options |
| `--window=1600x900` | a window of that size; without it, the full screen |
| `--rtx=off` | no [ray tracing](ray-tracing.md), to compare |

`F11` leaves or takes the full screen, `F12` opens the developer tools. Any other option goes to Electron.

## Make the application

```sh
npm run desktop:build
```

The Windows application is written to `desktop/My Game-win32-x64`, from any system. The folder is complete: copy it, or compress it, and start `My Game.exe`. `--out <folder>` writes it elsewhere. It is not signed, so Windows warns the first time a downloaded copy is opened.

On a graphics card that can trace rays, the application uses it: see [Ray tracing](ray-tracing.md). The program that does it, `photoreal-rtx.exe`, comes with the package of each [release](https://github.com/kruker9/photoreal/releases) and is copied next to the game. A package installed from the repository does not hold it, and the application says so when it is made.

Programs compiled ahead (see [Performance](performance.md)) work there as on the web, when they are in the built game.

## What the game can ask

`desktop` is undefined in a browser, which is how a game knows where it runs:

```ts
import { desktop } from 'photoreal-engine';

quitButton.hidden = !desktop;
quitButton.onclick = () => desktop?.quit();
```

## What the application allows

The page has no access to the computer: no Node, no file outside the built game, and no permission other than the pointer, the full screen, the keyboard and copying text. Links to `https` pages open in the browser of the player.

## Test it without a screen

Playwright drives the application, on a machine without a screen or a graphics card. `tests/image.test.ts` does it for the examples of the engine:

```ts
import electron from 'electron';
import { _electron } from 'playwright-core';

const app = await _electron.launch({
  executablePath: electron as unknown as string,
  args: ['node_modules/photoreal-engine/tools/window', '--game=dist', '--ozone-platform=headless', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await app.firstWindow();
```
