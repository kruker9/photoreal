import type { TourStop } from './level';
import type { Engine } from './engine';

const DURATION = 4;
/**
 * Benchmark tour: the camera follows the level's stops, four seconds each. The only reliable way to compare two
 * versions.
 */
export class Benchmark {
  private k = 0;
  private t = 0;
  private durations: number[] = [];
  private lines: string[] = [];
  private rays = 0;
  private before: {
    hour: number;
    timeScale: number;
    flashlight: boolean;
    p: [number, number, number];
    yaw: number;
    head: number;
  };
  constructor(
    private m: Engine,
    private stops: TourStop[],
    private end: (report: string) => void,
  ) {
    const { player: j, flashlight } = m;
    this.before = {
      hour: m.hour,
      timeScale: m.timeScale,
      flashlight: flashlight.lit,
      p: j.pos.toArray(),
      yaw: j.yaw,
      head: j.pitch,
    };
    m.timeScale = 0;
  }
  /** Advances one frame. False once the tour is over. */
  image(dt: number) {
    const { m } = this,
      e = this.stops[this.k],
      { player: j } = m;
    if (this.t === 0) {
      if (e.hour != null) m.hour = e.hour;
      m.flashlight.lit = !!e.flashlight;
      this.durations = [];
      m.pacer.measures = [];
      this.rays = m.rtx?.received ?? 0;
    }
    this.t += dt;
    const u = Math.min(1, this.t / DURATION),
      s = u * u * (3 - 2 * u),
      between = (a: number, b: number) => a + (b - a) * s;
    j.pos.set(between(e.from[0], e.to[0]), e.from[1], between(e.from[2], e.to[2]));
    j.setLook(between(...e.yaw), e.pitch);
    if (this.t > 0.8) this.durations.push(dt);
    if (this.t < DURATION) return true;
    const d = this.durations.sort((x, y) => y - x),
      average = d.reduce((x, y) => x + y, 0) / d.length,
      g = [...m.pacer.measures].sort((x, y) => x - y)[m.pacer.measures.length >> 1],
      fps = String(Math.round(1 / average)).padStart(4),
      worst = (d[Math.floor(d.length * 0.01)] * 1000).toFixed(1),
      { rtx } = m,
      rays =
        rtx && !rtx.failed
          ? `   rays ${rtx.cost.toFixed(1)} ms, ${Math.round((rtx.received - this.rays) / this.t)} times a second`
          : '';
    this.lines.push(
      `${e.name.padEnd(30)} ${fps} fps   99% under ${worst} ms${g ? `   GPU ${g.toFixed(1)} ms` : ''}${rays}`,
    );
    this.t = 0;
    if (++this.k < this.stops.length) return true;
    const a = this.before;
    m.flashlight.lit = a.flashlight;
    m.hour = a.hour;
    m.timeScale = a.timeScale;
    j.pos.set(...a.p);
    j.setLook(a.yaw, a.head);
    this.end([`${m.level.name}: ${m.image.w}×${m.image.h}`, m.gpuName, '', ...this.lines].join('\n'));
    return false;
  }
}
