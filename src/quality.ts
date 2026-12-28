import type { FramePacer } from './pacer';
import type { Settings } from './render/pipeline';

/** How play goes on this machine. */
export interface Smoothness {
  /** Images per second. */
  fps: number;
  /** Cost of an image for the graphics card, in milliseconds; null when the browser does not tell. */
  gpu: number | null;
  /** Share of the full resolution being rendered. */
  scale: number;
  /** At least 45 images per second. */
  smooth: boolean;
}

/** From the finest to the lightest: scale, share of the probes relit per image, reflections, air. */
const STEPS: readonly (readonly [number, number, boolean, boolean])[] = [
  [1, 1, true, true],
  [0.82, 1, true, true],
  [0.67, 0.8, true, true],
  [0.6, 0.7, true, true],
  [0.55, 0.6, true, true],
  [0.5, 0.5, true, true],
  [0.5, 0.4, false, true],
  [0.42, 0.3, false, false],
];
/** Step from which something else is given up first: see `relief`. */
const SPARED = 3;
/** Length of an observation, in milliseconds, and images left aside after a change. */
const WINDOW = 700,
  SETTLE = 12,
  /** Longest burst of work that is not held against the machine, in milliseconds. */
  BURST = 4000;
const median = (a: number[]) => a.sort((x, y) => x - y)[a.length >> 1];

/**
 * Automatic quality: lowers the resolution, then the costliest passes, until the machine holds 60 images per second.
 * It moves fast at first, then rarely, because every change shows.
 */
export class Quality {
  /** true: the engine adjusts the settings. false: they stay as the game left them. */
  auto = false;
  /** Share of the probes to relight. */
  light = 1;
  /**
   * Gives up something costly instead of going below a readable image, such as the rays of the graphics card. Answers
   * false when there is nothing left to give up; true: the image starts again from the finest step.
   */
  relief: () => boolean = () => false;
  /** Latest observation. */
  latest: Smoothness | null = null;
  private _step = 0;
  private wanted: Pick<Settings, 'scale' | 'reflections' | 'air'>;
  private intervals: number[] = [];
  private elapsed = 0;
  private skip = SETTLE;
  private windows = 0;
  private slow = 0;
  private easy = 0;
  /** Finest step that proved too heavy, the window from which it may be tried again, and how many to wait next time. */
  private failed = -1;
  private retry = 0;
  private patience = 30;
  private burst = 0;
  constructor(
    private settings: Settings,
    private pacer: FramePacer,
  ) {
    const { scale, reflections, air } = settings;
    this.wanted = { scale, reflections, air };
  }
  /** 0: everything the game asked for. 7: the lightest. */
  get step() {
    return this._step;
  }
  set step(k: number) {
    this._step = Math.max(0, Math.min(STEPS.length - 1, k));
    const [scale, light, reflections, air] = STEPS[this._step],
      { settings: s, wanted: w } = this;
    s.scale = Math.min(w.scale, scale);
    s.reflections = w.reflections && reflections;
    s.air = w.air && air;
    this.light = light;
    this.skip = SETTLE;
    this.slow = this.easy = 0;
    this.clear();
  }
  private clear() {
    this.intervals = [];
    this.elapsed = 0;
    this.pacer.measures.length = 0;
  }
  /**
   * One more image, `interval` milliseconds after the previous one. passing: the light is being redone after a door
   * opened or the hour jumped. That lasts a second: the image must not turn soft for it.
   */
  tick(interval: number, passing = false) {
    this.burst = passing ? this.burst + interval : 0;
    if (passing && this.burst < BURST) return this.clear();
    if (this.skip > 0) {
      if (--this.skip === 0) this.clear();
      return;
    }
    this.intervals.push(interval);
    this.elapsed += interval;
    if (this.elapsed < WINDOW || this.intervals.length < 8) return;
    const { measures } = this.pacer,
      fps = (1000 * this.intervals.length) / this.elapsed,
      wait = median(this.intervals),
      gpu = measures.length > 3 ? median([...measures]) : null;
    this.latest = { fps, gpu, scale: this.settings.scale, smooth: fps >= 45 };
    this.clear();
    if (this.auto) this.adjust(wait, gpu);
  }
  private adjust(wait: number, gpu: number | null) {
    const starting = this.windows++ < 6,
      // a card at rest slows its clock: its cost only counts when images are late or about to be
      late = (wait > 19 && (gpu === null || gpu > 11)) || (gpu ?? 0) > 15.5,
      load = Math.max(wait, gpu ?? 0) / 15;
    if (late) {
      this.easy = 0;
      if (++this.slow < (starting ? 1 : 2)) return;
      if (this._step >= SPARED && this.relief()) {
        this.failed = -1;
        this.patience = 30;
        this.step = 0;
        return;
      }
      this.failed = this._step;
      this.retry = this.windows + this.patience;
      this.patience = Math.min(480, this.patience * 2);
      this.step += load > 2.6 ? 3 : load > 1.7 ? 2 : 1;
      return;
    }
    this.slow = 0;
    // without a timer, nothing tells how much is left: the step is kept
    const again = this._step - 1 <= this.failed;
    if (gpu === null || this._step === 0 || (again && this.windows < this.retry)) return;
    const at = (k: number) => Math.min(this.wanted.scale, STEPS[k][0]),
      gain = (at(this._step - 1) / at(this._step)) ** 2;
    this.easy = gpu * gain < 13 ? this.easy + 1 : 0;
    if (this.easy <= (starting ? 0 : 5)) return;
    if (again) this.failed = this._step - 2;
    this.step--;
  }
}
