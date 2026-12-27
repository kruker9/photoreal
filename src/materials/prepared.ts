import type { WebGLRenderer } from 'three';
import { download } from '../files';

/** What tools/programs.js wrote down: the exact text of the programs of a game, line by line. */
interface Recorded {
  /** Extensions asked for before compiling: the browser only recognises a program when they are the same. */
  extensions: string[];
  /** Whether several draws can leave in one call: it shapes the programs. */
  multi: boolean;
  lines: string[];
  /** Lines of the vertex shader, lines of the fragment shader, then the attributes with an imposed number. */
  programs: [number[], number[], [number, string][]][];
}

/** Compiles the list a few programs at a time, and says when each one is done. */
const WORKER = /* js */ `
onmessage = ({ data: { extensions, programs, front } }) => {
  const gl = new OffscreenCanvas(4, 4).getContext('webgl2', {
    antialias: false, depth: false, stencil: false, alpha: false, powerPreference: 'high-performance',
  });
  const known = gl && extensions.map((e) => gl.getExtension(e)) && gl.getExtension('KHR_parallel_shader_compile');
  if (!known) return postMessage(-1);
  const shader = (type, text) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, text);
    gl.compileShader(s);
    return s;
  };
  let next = 0, under = [];
  const turn = () => {
    under = under.filter(([k, p]) => {
      if (!gl.getProgramParameter(p, known.COMPLETION_STATUS_KHR)) return true;
      gl.getProgramParameter(p, gl.LINK_STATUS); // only now does the browser keep it
      postMessage(k);
      return false;
    });
    while (under.length < front && next < programs.length) {
      const [vertex, fragment, attributes] = programs[next], p = gl.createProgram();
      gl.attachShader(p, shader(gl.VERTEX_SHADER, vertex));
      gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fragment));
      for (const [i, name] of attributes) gl.bindAttribLocation(p, i, name);
      gl.linkProgram(p);
      under.push([next++, p]);
    }
    gl.flush();
    if (under.length) setTimeout(turn, 4);
    else postMessage(-1);
  };
  turn();
};`;

/**
 * Compiles the programs of a game from their text, known in advance, while the level is still being built. On Windows
 * the first launch waits for the compiler far more than for anything else, and the text of a material is only known
 * once the scene stands: a list written beforehand gives the compiler those seconds.
 *
 * The browser shares compiled programs between contexts. A worker compiles the list in its own; here, a program of the
 * list is held back until the worker is done with it, then found at once.
 */
export class PreparedPrograms {
  /** Programs of the list by text, and those the engine asked for in the meantime. */
  private list = new Map<string, { done: boolean; waiting: WebGLProgram[] }>();
  private held = new Map<WebGLProgram, WebGLShader[]>();
  private worker?: Worker;
  private found = 0;
  private missed = 0;
  private gl: WebGL2RenderingContext;
  constructor(r: WebGLRenderer) {
    this.gl = r.getContext() as WebGL2RenderingContext;
  }
  /** Only where compiled programs are shared: browsers built on Chromium. */
  static get useful() {
    return (
      typeof OffscreenCanvas !== 'undefined' && 'userAgentData' in navigator && !('photorealRecorder' in globalThis)
    );
  }
  async start(url: string) {
    const { extensions, multi, lines, programs }: Recorded = JSON.parse(
        new TextDecoder().decode(await download(url, 'high')),
      ),
      { gl } = this;
    if (!gl.getExtension('KHR_parallel_shader_compile') || multi !== !!gl.getExtension('WEBGL_multi_draw')) return;
    const text = (l: number[]) => l.map((i) => lines[i]).join('\n'),
      texts = programs.map(([v, f, a]) => [text(v), text(f), a] as const),
      entries = texts.map(([v, f]) => {
        const e = { done: false, waiting: [] };
        this.list.set(v + f, e);
        return e;
      }) as { done: boolean; waiting: WebGLProgram[] }[],
      home = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' })),
      worker = (this.worker = new Worker(home));
    this.hold();
    worker.onmessage = ({ data: k }: MessageEvent<number>) => {
      if (k < 0) return this.stop();
      entries[k].done = true;
      for (const p of entries[k].waiting) this.link(p);
    };
    worker.onerror = () => this.stop();
    // some cores stay free for the page
    const front = Math.max(4, Math.min(12, (navigator.hardwareConcurrency || 8) - 6));
    worker.postMessage({ extensions, programs: texts, front });
    URL.revokeObjectURL(home);
  }
  /** Compiles for good a program held back until now. */
  private link(p: WebGLProgram) {
    const shaders = this.held.get(p),
      { gl } = this;
    if (!shaders) return;
    this.held.delete(p);
    const own = WebGL2RenderingContext.prototype;
    for (const s of shaders) own.compileShader.call(gl, s);
    own.linkProgram.call(gl, p);
  }
  /** The context tells which programs are asked for, until the worker is done. */
  private hold() {
    const { gl, held, list } = this,
      own = WebGL2RenderingContext.prototype,
      texts = new WeakMap<WebGLShader, string>();
    gl.shaderSource = (s, t) => {
      texts.set(s, t);
      own.shaderSource.call(gl, s, t);
    };
    gl.compileShader = () => {}; // with its program
    gl.linkProgram = (p) => {
      const shaders = gl.getAttachedShaders(p) ?? [],
        e = list.get(shaders.map((s) => texts.get(s)).join(''));
      held.set(p, shaders);
      if (e) this.found++;
      else this.missed++;
      if (e && !e.done) e.waiting.push(p);
      else this.link(p);
      if (this.missed > this.found + 12) {
        console.warn('programs: the list no longer matches this game, record it again with tools/programs.js');
        this.stop();
      }
    };
    // whoever cannot wait gets it compiled at once
    gl.getProgramParameter = (p, what) => {
      if (held.has(p)) {
        if (what === 0x91b1) return false; // COMPLETION_STATUS_KHR
        this.link(p);
      }
      return own.getProgramParameter.call(gl, p, what);
    };
    gl.getProgramInfoLog = (p) => {
      this.link(p);
      return own.getProgramInfoLog.call(gl, p);
    };
    gl.useProgram = (p) => {
      if (p) this.link(p);
      own.useProgram.call(gl, p);
    };
  }
  /** Everything back to normal: what was held back is compiled, and the context is left as it was. */
  stop() {
    this.worker?.terminate();
    this.worker = undefined;
    for (const p of [...this.held.keys()]) this.link(p);
    this.list.clear();
    const { gl } = this;
    for (const k of [
      'shaderSource',
      'compileShader',
      'linkProgram',
      'getProgramParameter',
      'getProgramInfoLog',
      'useProgram',
    ] as const)
      delete (gl as Partial<WebGL2RenderingContext>)[k];
  }
}
