// The window of a game on a computer: it shows the built game, the same files as on the web. Opened by tools/desktop.js.
//   --game=<folder>        the built game (by default, the one packaged with the application)
//   --page=<page>          page to open, index.html by default, with its options: index.html?level=2
//   --window=1600x900      in a window of that size instead of the full screen
//   --rtx=off              without ray tracing, to compare
import { app, BrowserWindow, dialog, ipcMain, protocol, session, shell } from 'electron';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { createReadStream, existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { Readable } from 'node:stream';

const here = import.meta.dirname,
  option = (/** @type {string} */ name) =>
    process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? '',
  game = resolve(option('game') || join(here, 'game')),
  home = 'app://game/',
  /** @type {Record<string, string>} */
  types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.woff2': 'font/woff2',
    '.ogg': 'audio/ogg',
    '.mp3': 'audio/mpeg',
    '.wasm': 'application/wasm',
  },
  // what a game asks for, and nothing else: no camera, no notifications
  allowed = new Set(['pointerLock', 'fullscreen', 'keyboardLock', 'clipboard-sanitized-write']);

// a laptop has two graphics cards: the strong one
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('disable-component-update'); // nothing is downloaded behind the game
// a real address, so that modules, storage and the cache of compiled code work as on the web
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } },
]);

/** Serves the files of the game, and only those. */
async function serve(/** @type {Request} */ { url }) {
  const missing = new Response(null, { status: 404 }),
    path = decodeURIComponent(new URL(url).pathname),
    file = resolve(game, '.' + (path.endsWith('/') ? path + 'index.html' : path));
  if (!url.startsWith(home) || !file.startsWith(game + sep)) return missing;
  try {
    const { size } = await stat(file).then((s) => (s.isFile() ? s : Promise.reject()));
    return new Response(/** @type {ReadableStream} */ (Readable.toWeb(createReadStream(file))), {
      headers: {
        'content-type': types[extname(file).toLowerCase()] ?? 'application/octet-stream',
        'content-length': String(size),
        'cache-control': 'no-cache', // a new version replaces the files in place
      },
    });
  } catch {
    return missing;
  }
}

/** @type {BrowserWindow | undefined} */
let window;
function open() {
  const [width, height] = option('window').split('x').map(Number);
  window = new BrowserWindow({
    ...(width && height ? { width, height, useContentSize: true } : { fullscreen: true }),
    autoHideMenuBar: true,
    backgroundColor: '#000',
    show: false,
    webPreferences: { preload: join(here, 'preload.cjs'), spellcheck: false },
  });
  window.removeMenu();
  window.once('ready-to-show', () => window?.show());
  const page = window.webContents;
  page.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url); // links open in the browser
    return { action: 'deny' };
  });
  page.on('will-navigate', (e) => {
    if (!e.url.startsWith(home)) e.preventDefault();
  });
  page.on('before-input-event', (e, { type, key }) => {
    if (type !== 'keyDown' || (key !== 'F11' && key !== 'F12')) return;
    if (key === 'F11') window?.setFullScreen(!window.isFullScreen());
    else page.toggleDevTools();
    e.preventDefault();
  });
  page.on('render-process-gone', (_, { reason }) => {
    if (reason === 'clean-exit') return;
    dialog.showErrorBox(app.name, `The game stopped (${reason}). Start it again.`);
    app.exit(1);
  });
  window.loadURL(home + (option('page') || 'index.html'));
}

/** @type {Promise<{ port: number, key: string } | { missing: string } | null> | undefined} */
let rays;
/** Starts the program that casts rays (native/), once. It ends with the application, whose input it reads. */
function startRays() {
  const name = `photoreal-rtx${process.platform === 'win32' ? '.exe' : ''}`,
    program = [
      process.env.PHOTOREAL_RTX,
      join(here, name), // in an application
      resolve(here, '../../native/target/release', name), // in the repository of the engine
    ].find((f) => f && existsSync(f)),
    key = randomBytes(24).toString('hex');
  if (!program || option('rtx') === 'off') return Promise.resolve(null);
  return new Promise((ok) => {
    const child = spawn(program, {
      env: { ...process.env, PHOTOREAL_RTX_KEY: key },
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    });
    let said = '';
    child.stderr.on('data', (text) => {
      process.stderr.write(text);
      said = (said + text).slice(-500);
    });
    child.on('error', (e) => ok({ missing: e.message }));
    child.on('exit', (code) => {
      rays = undefined;
      ok({ missing: said.trim() || `the program stopped at once, code ${code}` });
    });
    child.stdout.once('data', (said) => ok({ port: Number(String(said).match(/^PORT (\d+)/)?.[1]), key }));
  });
}
ipcMain.handle('rays', () => (rays ??= startRays()));
ipcMain.on('quit', () => app.quit());
app.on('window-all-closed', () => app.quit());
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    if (window?.isMinimized()) window.restore();
    window?.focus();
  });
  app.whenReady().then(() => {
    protocol.handle('app', serve);
    session.defaultSession.setSpellCheckerEnabled(false); // it would download a dictionary
    session.defaultSession.setPermissionRequestHandler((_, name, answer) => answer(allowed.has(name)));
    session.defaultSession.setPermissionCheckHandler((_, name) => allowed.has(name));
    open();
  });
}
