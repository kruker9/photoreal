import type { Player } from './player';

/** Radius of the stick, in CSS pixels. */
const REACH = 56;

/** Fingers: the left half of the canvas is a stick that starts where the finger lands, the right half looks around. */
export class Touch {
  private walk: { id: number; x: number; y: number } | null = null;
  private view: { id: number; x: number; y: number } | null = null;
  constructor(
    private canvas: HTMLCanvasElement,
    private player: Player,
    playing: () => boolean,
    /** Where the stick is, to draw it: its centre and the finger, in pixels of the page; null when released. */
    private onStick: ((s: { x: number; y: number; dx: number; dy: number } | null) => void) | undefined,
    signal: AbortSignal,
  ) {
    const o = { signal };
    canvas.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType !== 'touch' || !playing()) return;
        canvas.setPointerCapture(e.pointerId);
        const { left, width } = canvas.getBoundingClientRect(),
          p = { id: e.pointerId, x: e.clientX, y: e.clientY };
        if (e.clientX - left < width / 2) this.walk ??= p;
        else this.view ??= p;
      },
      o,
    );
    canvas.addEventListener(
      'pointermove',
      (e) => {
        const { walk, view } = this;
        if (e.pointerId === walk?.id) {
          const dx = e.clientX - walk.x,
            dy = e.clientY - walk.y,
            k = 1 / Math.max(REACH, Math.hypot(dx, dy));
          player.stick.set(dx * k, -dy * k);
          this.onStick?.({ x: walk.x, y: walk.y, dx: dx * k * REACH, dy: dy * k * REACH });
        } else if (e.pointerId === view?.id) {
          // a swipe across half the screen turns by about a quarter turn
          const k = 1500 / canvas.clientWidth;
          player.look((e.clientX - view.x) * k, (e.clientY - view.y) * k);
          view.x = e.clientX;
          view.y = e.clientY;
        }
      },
      o,
    );
    for (const end of ['pointerup', 'pointercancel'] as const)
      canvas.addEventListener(
        end,
        (e) => {
          if (e.pointerId === this.walk?.id) this.release();
          else if (e.pointerId === this.view?.id) this.view = null;
        },
        o,
      );
  }
  release() {
    this.walk = null;
    this.player.stick.set(0, 0);
    this.onStick?.(null);
  }
  /** During play, fingers move the player and no longer the page. */
  hold(b: boolean) {
    this.canvas.style.touchAction = b ? 'none' : '';
    if (!b) this.release();
  }
}
