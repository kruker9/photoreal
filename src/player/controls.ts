import type { Player } from './player';

export interface Listeners {
  /** Play begins or stops (Escape, mouse released). */
  onPlayingChange(playing: boolean): void;
  /** A key pressed during play. Keyboard codes: KeyE, KeyF… */
  onKey(code: string): void;
}

/** Mouse and keyboard (AZERTY and QWERTY): look, walk, run (Shift), crouch (C), jump (Space). */
export class Controls {
  /** The player is in control. */
  playing = false;
  private held = false;
  private slide = false;
  constructor(
    private canvas: HTMLCanvasElement,
    private player: Player,
    private e: Listeners,
  ) {
    canvas.addEventListener('click', () => {
      if (this.playing && document.pointerLockElement !== canvas) this.enter();
    });
    canvas.addEventListener('pointerdown', () => (this.slide = true));
    window.addEventListener('pointerup', () => (this.slide = false));
    document.addEventListener('pointerlockchange', () => {
      if (!document.pointerLockElement && this.held) this.play(false);
      this.held = !!document.pointerLockElement;
    });
    document.addEventListener('mousemove', (m) => {
      if (this.playing && (document.pointerLockElement === canvas || this.slide)) player.look(m.movementX, m.movementY);
    });
    window.addEventListener('keydown', (k) => {
      if (/^(SELECT|INPUT|TEXTAREA)$/.test((k.target as HTMLElement)?.tagName) && !this.playing) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'Tab', 'F3'].includes(k.code)) k.preventDefault();
      if (k.repeat) return;
      if (k.code === 'Escape' && this.playing && !document.pointerLockElement) this.play(false);
      if (!this.playing) return;
      player.keys.add(k.code);
      e.onKey(k.code);
    });
    window.addEventListener('keyup', (k) => player.keys.delete(k.code));
    window.addEventListener('blur', () => player.keys.clear());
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
    this.e.onPlayingChange(b);
  }
}
