import type { Engine } from 'photoreal-engine';
import { inspectDevice } from 'photoreal-engine/device';

const $ = <E extends HTMLElement>(selector: string) => document.querySelector<E>(selector)!,
  play = $<HTMLButtonElement>('#play'),
  leave = $('#leave'),
  report = $('#report'),
  device = inspectDevice(),
  test = location.search === '?test';
let engine: Engine | null = null;

function ready(label: string) {
  play.textContent = label;
  play.disabled = play.hidden = false;
}
async function load() {
  play.disabled = true;
  // the engine and the level are only downloaded now
  const [{ createEngine }, { sundial }] = await Promise.all([import('photoreal-engine'), import('../sundial/level')]),
    canvas = document.createElement('canvas');
  $('figure').prepend(canvas);
  const scene = (engine = await createEngine(sundial, {
    canvas,
    assets: '../photoreal/',
    textures: device.modest ? 'light' : 'progressive',
    quality: 'auto',
    rays: device.modest ? 96 : undefined,
    onProgress: (label, part) => (play.textContent = `${label}, ${Math.round(part * 100)} %`),
    onPlayingChange: (playing) => (play.hidden = playing),
    onLost: quit,
  }));
  scene.start();
  leave.hidden = false;
  const { fps, scale, smooth } = await scene.measure();
  report.textContent = `${Math.round(fps)} images per second at ${Math.round(scale * 100)} % of the resolution.`;
  if (smooth || test) ready('Play');
  else quit();
}
function quit() {
  const canvas = $('figure canvas');
  engine?.dispose();
  engine = null;
  canvas.remove();
  leave.hidden = true;
  ready('Walk in');
}
play.onclick = () => (engine ? engine.controls.enter() : load());
leave.onclick = quit;

// better to say so than to download in vain
if (!device.ok && !test) {
  play.disabled = true;
  play.textContent = 'This scene needs a graphics card';
}
if (test) Object.assign(window, { scene: () => engine });
