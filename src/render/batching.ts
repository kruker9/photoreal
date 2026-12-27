import * as T from 'three';
import { join, type Range } from '../geometry/batches';

/**
 * A draw call costs the processor five to ten microseconds, whether it shows a pebble or a whole wall: at a thousand
 * calls per image, that is what limits the frame rate, not the graphics card. Everything that shares a material
 * therefore sits in one mesh and leaves in one call with several pieces (WEBGL_multi_draw, or a loop on the rare
 * browsers without it).
 */
const UNIT_COPIES = 17, // read by the vertices, beyond the sixteen places the materials fill
  UNIT_PICKS = 18,
  /** Width of the two textures of a set of copies. */
  WIDTH = 1024;

/** Part of the world that is drawn or left out as a whole. */
interface Zone {
  sphere: T.Sphere;
}
const sphereOf = (g: T.BufferGeometry) => {
  if (!g.boundingSphere) g.computeBoundingSphere();
  const s = g.boundingSphere!.clone();
  s.radius += 0.02;
  return s;
};

/** Draws many pieces in one call, and sorts them for the camera of the pass under way. */
export class Batching {
  /** Limit of the pass under way, for the batches that follow it (shadows of the flashlight). */
  reach: { p: T.Vector3; r: number } | null = null;
  /** Does the pass under way show what is only drawn up close? Otherwise the version for the distance stands in. */
  close = false;
  readonly gl: WebGL2RenderingContext;
  readonly ext: any;
  private view = new T.Frustum();
  private eye = new T.Vector3();
  private toView = new T.Matrix4();
  private known = new WeakMap<WebGLProgram, WebGLUniformLocation | null>();
  constructor(
    readonly r: T.WebGLRenderer,
    scene: T.Scene,
  ) {
    this.gl = r.getContext() as WebGL2RenderingContext;
    this.ext = r.extensions.get('WEBGL_multi_draw');
    scene.onBeforeRender = (_r, _s, camera) => {
      this.view.setFromProjectionMatrix(
        this.toView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      );
      this.eye.setFromMatrixPosition(camera.matrixWorld);
    };
  }
  /** Is it in view, and within the limits? It is shown between the distances `from` and `near`, 0 for no limit. */
  sees({ sphere: s }: Zone, bounded: boolean, near = 0, from = 0) {
    return (
      !(bounded && this.reach && s.center.distanceTo(this.reach.p) >= this.reach.r) &&
      !(near && s.center.distanceTo(this.eye) >= near) &&
      !(from && this.close && s.center.distanceTo(this.eye) < from) &&
      this.view.intersectsSphere(s)
    );
  }
  type(g: T.BufferGeometry) {
    return g.index!.array.BYTES_PER_ELEMENT === 2 ? this.gl.UNSIGNED_SHORT : this.gl.UNSIGNED_INT;
  }

  /** Fixed pieces of one material: only those in view leave, whatever the pass. bounded: they follow `reach`. */
  zones(pieces: T.BufferGeometry[], m: T.Material, bounded = false): T.Mesh {
    const zones = pieces.map((g) => ({ sphere: sphereOf(g) })),
      { geometry: g, ranges } = join(pieces),
      type = this.type(g),
      bytes = g.index!.array.BYTES_PER_ELEMENT,
      counts = new Int32Array(ranges.length),
      starts = new Int32Array(ranges.length),
      o = new T.Mesh(g, m);
    g.boundingSphere = zones.reduce((a, z) => a.union(z.sphere), zones[0].sphere.clone());
    let n = 0;
    // three.js draws the first piece, and so prepares the material and the vertices for the others
    o.onBeforeRender = () => {
      n = 0;
      let end = -1;
      ranges.forEach((q, i) => {
        if (!this.sees(zones[i], bounded)) return;
        if (q.start === end)
          counts[n - 1] += q.count; // neighbours in memory leave together
        else {
          starts[n] = q.start * bytes;
          counts[n++] = q.count;
        }
        end = q.start + q.count;
      });
      g.setDrawRange(n ? starts[0] / bytes : 0, n ? counts[0] : 0);
    };
    o.onAfterRender = () => {
      const { gl, ext, r } = this;
      if (n < 2) return;
      if (ext) ext.multiDrawElementsWEBGL(gl.TRIANGLES, counts, 1, type, starts, 1, n - 1);
      else for (let i = 1; i < n; i++) gl.drawElements(gl.TRIANGLES, counts[i], type, starts[i]);
      for (let i = 1; i < n; i++) r.info.render.triangles += counts[i] / 3;
    };
    return o;
  }

  /** Tells a program where its two textures of copies are, once: three.js does not know them. */
  prepare(p: WebGLProgram) {
    if (this.known.has(p)) return;
    const { gl } = this,
      current = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram | null;
    gl.useProgram(p);
    gl.uniform1i(gl.getUniformLocation(p, 'tCopies'), UNIT_COPIES);
    gl.uniform1i(gl.getUniformLocation(p, 'tPicks'), UNIT_PICKS);
    gl.useProgram(current);
    this.known.set(p, gl.getUniformLocation(p, 'uDraw'));
  }
  /** Number of the piece, for the browsers that draw them one at a time. */
  number(p: WebGLProgram, i: number) {
    this.gl.uniform1i(this.known.get(p)!, i);
  }
  bind(copies: T.Texture, picks: T.Texture) {
    const { gl, r } = this,
      handle = (t: T.Texture) => (r.properties.get(t) as { __webglTexture: WebGLTexture }).__webglTexture;
    r.state.bindTexture(gl.TEXTURE_2D, handle(copies), gl.TEXTURE0 + UNIT_COPIES);
    r.state.bindTexture(gl.TEXTURE_2D, handle(picks), gl.TEXTURE0 + UNIT_PICKS);
  }
}

/**
 * Thousands of copies of dozens of shapes, of one material (flag COPIES), drawn in one call. The placements stay on
 * the graphics card in a texture; a second one lists which copies each piece shows.
 */
export class Copies {
  readonly mesh: T.Mesh;
  readonly ranges: Range[];
  /** Pieces to draw: indices, first index in bytes, copies. A piece with no copy costs nothing. */
  readonly counts: Int32Array;
  readonly starts: Int32Array;
  readonly shown: Int32Array;
  /** Pieces in use. */
  n = 0;
  /** For each piece, where its list begins; the lists follow, from `lists`. */
  readonly picks: Uint32Array;
  readonly lists: number;
  /** Called before each pass, to choose the pieces. */
  choose: (() => void) | null = null;
  private copies: T.DataTexture;
  private picked: T.DataTexture;
  /** matrices, tints: 16 and 3 numbers per copy. pieces: how many a call can hold. */
  constructor(
    private batching: Batching,
    shapes: T.BufferGeometry[],
    m: T.Material,
    matrices: ArrayLike<number>,
    tints: ArrayLike<number>,
    pieces: number,
  ) {
    const { geometry: g, ranges } = join(shapes),
      { r, gl, ext } = batching,
      n = matrices.length / 16,
      rows = Math.max(1, Math.ceil((n * 4) / WIDTH)),
      d = new Float32Array(WIDTH * rows * 4);
    for (let i = 0; i < n; i++) {
      const to = i * 16; // three rows of the matrix, then the tint
      for (let row = 0; row < 3; row++)
        for (let c = 0; c < 4; c++) d[to + row * 4 + c] = matrices[i * 16 + c * 4 + row];
      for (let k = 0; k < 3; k++) d[to + 12 + k] = tints[i * 3 + k];
    }
    this.ranges = ranges;
    this.counts = new Int32Array(pieces);
    this.starts = new Int32Array(pieces);
    this.shown = new Int32Array(pieces);
    this.lists = pieces;
    this.picks = new Uint32Array(WIDTH * Math.ceil((pieces + n) / WIDTH));
    this.copies = new T.DataTexture(d, WIDTH, rows, T.RGBAFormat, T.FloatType);
    this.picked = new T.DataTexture(
      this.picks,
      WIDTH,
      this.picks.length / WIDTH,
      T.RedIntegerFormat,
      T.UnsignedIntType,
    );
    this.picked.internalFormat = 'R32UI';
    this.copies.needsUpdate = true;
    r.initTexture(this.copies);
    this.send();
    g.setDrawRange(0, 0); // three.js only prepares: the whole call leaves afterwards
    g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4);
    this.mesh = new T.Mesh(g, m);
    this.mesh.frustumCulled = false;
    const type = batching.type(g);
    this.mesh.onBeforeRender = (_r, _s, _c, _g, material) => {
      this.choose?.();
      const p = (r.properties.get(material) as { currentProgram?: { program: WebGLProgram } }).currentProgram;
      if (p) batching.prepare(p.program);
      batching.bind(this.copies, this.picked);
    };
    this.mesh.onAfterRender = () => {
      const { counts, starts, shown, n } = this,
        p = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram;
      if (!n) return;
      batching.prepare(p);
      if (ext) ext.multiDrawElementsInstancedWEBGL(gl.TRIANGLES, counts, 0, type, starts, 0, shown, 0, n);
      else
        for (let i = 0; i < n; i++) {
          if (!shown[i]) continue;
          batching.number(p, i);
          gl.drawElementsInstanced(gl.TRIANGLES, counts[i], type, starts[i], shown[i]);
        }
      for (let i = 0; i < n; i++) r.info.render.triangles += (counts[i] / 3) * shown[i];
    };
  }
  /** Piece i shows a shape, for the copies listed from `first` in `picks`. */
  piece(i: number, shape: number, first: number, copies: number) {
    const { start, count } = this.ranges[shape];
    this.picks[i] = first;
    this.counts[i] = count;
    this.starts[i] = start * this.mesh.geometry.index!.array.BYTES_PER_ELEMENT;
    this.shown[i] = copies;
  }
  /** `picks` has changed: it leaves for the graphics card. */
  send() {
    this.picked.needsUpdate = true;
    this.batching.r.initTexture(this.picked);
  }
}

/** Copies that do not change version, sorted by zones and shown between two distances, 0 for no limit. */
export function scattered(
  batching: Batching,
  m: T.Material,
  items: { geo: T.BufferGeometry; m: ArrayLike<number>; c: ArrayLike<number> }[],
  size: [number, number],
  near: number,
  from: number,
): Copies {
  const zones: { shape: number; first: number; ids: number[]; sphere: T.Sphere }[] = [],
    total = items.reduce((s, it) => s + it.m.length / 16, 0),
    matrices = new Float32Array(total * 16),
    tints = new Float32Array(total * 3),
    place = new T.Matrix4(),
    s = new T.Sphere();
  let w = 0;
  items.forEach((it, shape) => {
    const cells = new Map<string, number[]>();
    for (let i = 0; i < it.m.length / 16; i++) {
      const k = Math.floor(it.m[i * 16 + 12] / size[0]) + ',' + Math.floor(it.m[i * 16 + 14] / size[1]);
      let a = cells.get(k);
      if (!a) cells.set(k, (a = []));
      a.push(i);
    }
    if (!it.geo.boundingSphere) it.geo.computeBoundingSphere();
    for (const ids of cells.values()) {
      const sphere = new T.Sphere().makeEmpty();
      zones.push({ shape, first: w, ids, sphere });
      for (const id of ids) {
        for (let k = 0; k < 16; k++) matrices[w * 16 + k] = it.m[id * 16 + k];
        for (let k = 0; k < 3; k++) tints[w * 3 + k] = it.c[id * 3 + k];
        sphere.union(s.copy(it.geo.boundingSphere!).applyMatrix4(place.fromArray(it.m, id * 16)));
        w++;
      }
    }
  });
  const o = new Copies(
    batching,
    items.map((it) => it.geo),
    m,
    matrices,
    tints,
    zones.length,
  );
  zones.forEach((z, i) => o.piece(i, z.shape, o.lists + z.first, z.ids.length));
  for (let i = 0; i < total; i++) o.picks[o.lists + i] = i;
  o.n = zones.length;
  o.send();
  o.choose = () => zones.forEach((z, i) => (o.shown[i] = batching.sees(z, true, near, from) ? z.ids.length : 0));
  return o;
}
