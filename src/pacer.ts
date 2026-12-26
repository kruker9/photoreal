import type * as T from 'three';

/**
 * Frame pacing and GPU timer. Left alone, Chrome piles up frames and then freezes for up to a second; with fences
 * (fenceSync, flush) it freezes 50 to 70 ms several times per second. Here a frame waits while the GPU has not yet
 * reported on the previous four (three when a frame costs more than 10 ms): the GPU stays busy, hence fast, and the
 * queue stays short.
 */
export class FramePacer {
  /** Cost of a frame for the GPU, in milliseconds, smoothed. */
  cost = 7;
  queueLength = 4;
  heavyQueueLength = 3;
  /** Frames skipped since the start. */
  skipped = 0;
  /** true: stops timing, for measuring tools that do it themselves. */
  uncapped = false;
  /** Latest measured costs. */
  measures: number[] = [];
  private gl: WebGL2RenderingContext;
  private tq: any;
  private qs: WebGLQuery[] = [];
  private fences: WebGLSync[] = [];
  private q: WebGLQuery | null = null;
  constructor(r: T.WebGLRenderer) {
    this.gl = r.getContext() as WebGL2RenderingContext;
    this.tq = this.gl.getExtension('EXT_disjoint_timer_query_webgl2');
  }
  private collect() {
    const { gl, tq, qs } = this;
    while (tq && qs.length && gl.getQueryParameter(qs[0], gl.QUERY_RESULT_AVAILABLE)) {
      const z = qs.shift()!;
      if (!gl.getParameter(tq.GPU_DISJOINT_EXT)) {
        const c = gl.getQueryParameter(z, gl.QUERY_RESULT) / 1e6;
        this.measures.push(c);
        this.cost += (Math.min(c, 60) - this.cost) * (c > this.cost ? 0.6 : 0.15);
      }
      gl.deleteQuery(z);
      if (this.measures.length > 400) this.measures.shift();
    }
  }
  private get inFlight() {
    if (this.tq) return this.qs.length;
    const { gl, fences: b } = this; // no timer (other browsers): plain fences
    while (b.length && gl.getSyncParameter(b[0], gl.SYNC_STATUS) === gl.SIGNALED) gl.deleteSync(b.shift()!);
    return b.length;
  }
  /** Is the GPU ready for one more frame? pending: milliseconds since the last one. */
  ready(pending: number) {
    this.collect();
    if (this.inFlight < (this.cost > 10 ? this.heavyQueueLength : this.queueLength)) return true;
    if (pending < 250) {
      this.skipped++;
      return false;
    }
    for (const z of this.qs.splice(0)) this.gl.deleteQuery(z);
    for (const z of this.fences.splice(0)) this.gl.deleteSync(z);
    return true;
  }
  begin() {
    this.q = null;
    if (!this.tq || this.uncapped || this.qs.length >= 8) return;
    this.q = this.gl.createQuery()!;
    this.gl.beginQuery(this.tq.TIME_ELAPSED_EXT, this.q);
  }
  end() {
    const { gl, tq, q } = this;
    if (q) {
      gl.endQuery(tq.TIME_ELAPSED_EXT);
      this.qs.push(q);
    } else if (!tq) this.fences.push(gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!);
  }
}
