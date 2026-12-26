import { createEngine } from 'photoreal-engine';
import { sundial } from './level';

const $ = (selector: string) => document.querySelector<HTMLElement>(selector)!,
  test = new URLSearchParams(location.search).has('test');

const engine = await createEngine(sundial, {
  canvas: $('canvas') as HTMLCanvasElement,
  test,
  assets: '../photoreal/',
  lighting: 'realtime',
  rays: test ? 48 : undefined,
  onProgress: (label, part) => ($('#status').textContent = part < 1 ? `Loading: ${label}` : 'Click to enter'),
  onPlayingChange: (playing) => document.body.classList.toggle('playing', playing),
  onFrame() {
    // hold E or R to turn the sky, until the riddle is solved
    if (engine.level.solved) return;
    const { keys } = engine.player;
    engine.timeScale = 2700 * (+keys.has('KeyE') - +keys.has('KeyR'));
  },
});
document.body.classList.add('ready');
document.body.onclick = () => engine.controls.playing || engine.controls.enter();
if (test) Object.assign(window, { engine });
else engine.start();
