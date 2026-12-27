// Writes down the programs of a game, for the engine to compile them while the level is being built.
//   node programs.js <address of the built game> <programs.bin>
// Run it on the final build, served at that address, then give the file to createEngine: { programs: './programs.bin' }.
// To run again whenever the game or the engine changes: a list out of date is ignored, and says so in the console.
// Needs Node 22 and Chrome, found on its own or given in the CHROME variable. No graphics card needed: nothing is drawn.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const [address, out] = process.argv.slice(2);
if (!address || !out) {
  console.log('node programs.js <address of the built game> <programs.bin>');
  process.exit(1);
}
const { env } = process,
  chrome = [
    env.CHROME,
    ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].map(
      (d) => d && join(d, 'Google/Chrome/Application/chrome.exe'),
    ),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].find((f) => f && existsSync(f));
if (!chrome) throw new Error('Chrome not found: give its path in the CHROME variable');

/** Runs in the page before the game: notes what is compiled, and draws nothing. */
const recorder = () => {
  const own = WebGL2RenderingContext.prototype,
    before = {
      ...Object.fromEntries(
        ['getExtension', 'shaderSource', 'linkProgram', 'bindAttribLocation'].map((k) => [k, own[k]]),
      ),
    },
    texts = new WeakMap(),
    numbers = new WeakMap(),
    note = { extensions: [], multi: false, programs: [], latest: 0 },
    seen = new Set();
  globalThis.photorealRecorder = note;
  own.getExtension = function (name) {
    if (!note.extensions.includes(name)) note.extensions.push(name);
    return before.getExtension.call(this, name);
  };
  own.shaderSource = function (s, t) {
    texts.set(s, t);
    before.shaderSource.call(this, s, t);
  };
  own.bindAttribLocation = function (p, i, name) {
    numbers.set(p, [...(numbers.get(p) ?? []), [i, name]]);
    before.bindAttribLocation.call(this, p, i, name);
  };
  own.linkProgram = function (p) {
    const pair = this.getAttachedShaders(p).map((s) => texts.get(s));
    note.multi = !!before.getExtension.call(this, 'WEBGL_multi_draw');
    if (!seen.has(pair.join(''))) {
      seen.add(pair.join(''));
      note.programs.push([...pair, numbers.get(p) ?? []]);
      note.latest = performance.now();
    }
    before.linkProgram.call(this, p);
  };
  for (const k of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements'])
    own[k] = () => {};
};

const profile = mkdtempSync(join(tmpdir(), 'programs-')),
  browser = spawn(
    chrome,
    [
      '--headless=new',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
      '--mute-audio',
      '--window-size=320,180',
      '--no-first-run',
      '--disable-background-networking',
      ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
const wait = (/** @type {number} */ ms) => new Promise((ok) => setTimeout(ok, ms));
try {
  /** @type {string} */
  const port = await new Promise((ok, ko) => {
    let said = '';
    browser.stderr.on('data', (d) => {
      const m = (said += d).match(/ws:\/\/[^:]+:(\d+)\//);
      if (m) ok(m[1]);
    });
    browser.on('exit', () => ko(new Error(`Chrome did not start\n${said}`)));
  });
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(),
    line = new WebSocket(tabs.find((/** @type {{ type: string }} */ t) => t.type === 'page').webSocketDebuggerUrl),
    /** @type {Map<number, (v: any) => void>} */
    answers = new Map();
  await new Promise((ok) => line.addEventListener('open', ok));
  line.addEventListener('message', ({ data }) => {
    const { id, result, error, method, params } = JSON.parse(data);
    if (id) answers.get(id)?.(error ?? result);
    else if (method === 'Runtime.exceptionThrown') console.error(params.exceptionDetails.exception?.description);
  });
  let n = 0;
  const ask = (/** @type {string} */ method, params = {}) =>
      new Promise((ok) => {
        answers.set(++n, ok);
        line.send(JSON.stringify({ id: n, method, params }));
      }),
    page = async (/** @type {string} */ expression) =>
      (await ask('Runtime.evaluate', { expression, returnByValue: true })).result?.value;
  await ask('Page.enable');
  await ask('Runtime.enable');
  await ask('Page.addScriptToEvaluateOnNewDocument', { source: `(${recorder})()` });
  await ask('Page.navigate', { url: address });
  // until the engine is ready, then as long as new programs come in with the first images
  for (const start = Date.now(); ;) {
    await wait(500);
    const [ready, count, quiet] = (await page(
      `[performance.getEntriesByName('photoreal:ready').length, photorealRecorder.programs.length, performance.now() - photorealRecorder.latest]`,
    )) ?? [0, 0, 0];
    process.stdout.write(`\r${count} programs `);
    if (ready && quiet > 5000) break;
    if (Date.now() - start > 600_000) throw new Error('the game is still not ready after ten minutes');
  }
  const { extensions, multi, programs } = JSON.parse(await page('JSON.stringify(photorealRecorder)')),
    /** @type {Map<string, number>} */
    lines = new Map(),
    split = (/** @type {string} */ t) =>
      t.split('\n').map((l) => {
        if (!lines.has(l)) lines.set(l, lines.size);
        return lines.get(l);
      }),
    list = programs.map((/** @type {[string, string, unknown]} */ [v, f, a]) => [split(v), split(f), a]),
    file = gzipSync(JSON.stringify({ extensions, multi, lines: [...lines.keys()], programs: list }), { level: 9 });
  writeFileSync(out, file);
  console.log(`written to ${out}, ${Math.round(file.length / 1024)} KB`);
  line.close();
} finally {
  browser.kill();
  await wait(500);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
