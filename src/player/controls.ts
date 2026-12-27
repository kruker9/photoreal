import type { Player } from './player';
import { Touch } from './touch';

export interface Listeners {
  /** Play begins or stops (Escape, mouse released). */
  onPlayingChange(playing: boolean): void;
  /** A key pressed during play. Keyboard codes: KeyE, KeyF… */
  onKey(code: string): void;
  /** The stick under the left thumb: centre and offset, in pixels of the page; null when released. */
  onStick?(s: { x: number; y: number; dx: number; dy: number } | null): void;
}

/** Mouse and keyboard (AZERTY and QWERTY): look, walk, run (Shift), crouch (C), jump (Space). */
export class Controls {
  /** The player is in control. */
  playing = false;
  private held = false;
  private slide = false;
  private listening = new AbortController();
  private touch: Touch;
  constructor(
    private canvas: HTMLCanvasElement,
    private player: Player,
    private e: Listeners,
  ) {
    const { signal } = this.listening,
      o = { signal };
    this.touch = new Touch(canvas, player, () => this.playing, e.onStick, signal);
    canvas.addEventListener(
      'click',
      () => {
        if (this.playing && document.pointerLockElement !== canvas) this.enter();
      },
      o,
    );
    canvas.addEventListener('pointerdown', () => (this.slide = true), o);
    window.addEventListener('pointerup', () => (this.slide = false), o);
    document.addEventListener(
      'pointerlockchange',
      () => {
        if (!document.pointerLockElement && this.held) this.play(false);
        this.held = document.pointerLockElement === canvas;
      },
      o,
    );
    document.addEventListener(
      'mousemove',
      (m) => {
        if (this.playing && (document.pointerLockElement === canvas || this.slide))
          player.look(m.movementX, m.movementY);
      },
      o,
    );
    window.addEventListener(
      'keydown',
      (k) => {
        // outside play, the keys belong to the page: scrolling, fields, shortcuts
        if (!this.playing) return;
        if (['Space', 'ArrowUp', 'ArrowDown', 'Tab', 'F3'].includes(k.code)) k.preventDefault();
        if (k.repeat) return;
        if (k.code === 'Escape' && !document.pointerLockElement) {
          this.play(false);
          return;
        }
        player.keys.add(k.code);
        e.onKey(k.code);
      },
      o,
    );
    window.addEventListener('keyup', (k) => player.keys.delete(k.code), o);
    window.addEventListener('blur', () => player.keys.clear(), o);
  }
  /** Stops listening and gives the mouse back. */
  dispose() {
    if (this.playing) this.play(false);
    this.listening.abort();
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
  }
  /** Captures the mouse and begins. Call it from a click. */
  enter() {
    const request = (o?: object) => (this.canvas.requestPointerLock as any)(o) as Promise<void> | undefined;
    try {
      request({ unadjustedMovement: true })?.catch?.(() => {
        try {
          request()?.catch?.(() => {});
        } catch {
          /* mouse capture refused: drag to look around */
        }
      });
    } catch {
      /* mouse capture refused: drag to look around */
    }
    this.play(true);
  }
  play(b: boolean) {
    this.playing = b;
    if (!b) this.player.keys.clear();
    this.touch.hold(b);
    this.e.onPlayingChange(b);
  }
}
