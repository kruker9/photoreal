#!/usr/bin/env node
// A game as an application for the computer, with Electron. The game must be built first: this takes its folder.
//   photoreal-desktop run dist                     opens it, to try it
//   photoreal-desktop build dist [--out desktop]   makes the Windows application, from any system
// run passes the options of tools/window/main.js on: --page=index.html?level=2 --window=1600x900
// Needs Node 22.12 and the packages electron and, for build, @electron/packager.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [command, folder, ...rest] = process.argv.slice(2),
  shell = fileURLToPath(new URL('./window/', import.meta.url)),
  // the packages of the game, not those of the engine
  fromGame = createRequire(resolve('package.json')),
  find = (/** @type {string} */ name) => {
    try {
      return fromGame.resolve(name);
    } catch {
      throw new Error(`${name} is missing: npm install --save-dev electron @electron/packager`);
    }
  };
if (!['run', 'build'].includes(command) || !folder) {
  console.log('photoreal-desktop run <built game> [options]\nphotoreal-desktop build <built game> [--out <folder>]');
  process.exit(1);
}
const game = resolve(folder);
if (!existsSync(join(game, 'index.html'))) throw new Error(`no index.html in ${game}: build the game first`);

if (command === 'run') {
  const electron = fromGame(find('electron'));
  spawn(electron, [shell, `--game=${game}`, ...rest], { stdio: 'inherit' }).on('exit', (c) => process.exit(c ?? 1));
} else {
  const { name, productName = name, version = '0.0.0', author } = JSON.parse(readFileSync('package.json', 'utf8')),
    electronVersion = fromGame('electron/package.json').version,
    out = resolve(rest.includes('--out') ? rest[rest.indexOf('--out') + 1] : 'desktop'),
    { packager } = await import(pathToFileURL(find('@electron/packager')).href),
    stage = mkdtempSync(join(tmpdir(), 'desktop-'));
  try {
    // the package brings the program that casts rays; in the repository of the engine, it is where cargo leaves it
    const rays = ['window/photoreal-rtx.exe', '../native/target/x86_64-pc-windows-gnu/release/photoreal-rtx.exe']
      .map((f) => fileURLToPath(new URL(f, import.meta.url)))
      .find(existsSync);
    cpSync(shell, stage, { recursive: true });
    if (rays) cpSync(rays, join(stage, 'photoreal-rtx.exe'));
    else console.warn('photoreal-rtx.exe is missing: this application will do without ray tracing');
    writeFileSync(
      join(stage, 'package.json'),
      JSON.stringify({ name, productName, version, author, type: 'module', main: 'main.js' }),
    );
    const [made] = await packager({
      dir: stage,
      out,
      name: productName,
      platform: 'win32',
      arch: 'x64',
      electronVersion,
      asar: false,
      prune: false,
      overwrite: true,
      quiet: true,
      afterCopy: [({ buildPath }) => cpSync(game, join(buildPath, 'game'), { recursive: true })],
    });
    console.log(`${productName} ${version}, with Electron ${electronVersion}: ${join(made, productName + '.exe')}`);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
