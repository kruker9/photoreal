import * as T from 'three';
import type { Uniforms } from '../../level';
import { blit, FSV } from '../textures';
import type { Op } from './link';

const COPY = /* glsl */ `
precision highp float;
uniform sampler2D tFrom;
uniform float uLevel;
varying vec2 vUv;
void main() {
  gl_FragColor = textureLod(tFrom, vUv, uLevel);
}
`;
/** Widest copy; one that is drawn again and again while the sun turns is lighter. The rays only want mean colours. */
const WIDEST = 2048,
  WIDEST_REDRAWN = 1024;

/**
 * The textures of the level that its light is computed with, copied for the native program. One that the level draws
 * itself is copied again each time it is marked with `needsUpdate`, without making the graphics card wait.
 */
export class Copies {
  private seen = new Map<string, number>();
  private ready: Op[] = [];
  private busy = false;
  private m = new T.ShaderMaterial({
    name: 'copy for the rays',
    vertexShader: FSV,
    fragmentShader: COPY,
    uniforms: { tFrom: { value: null }, uLevel: { value: 0 } },
    depthTest: false,
    depthWrite: false,
  });
  constructor(
    private r: T.WebGLRenderer,
    private G: Uniforms,
    private names: string[],
  ) {}
  /** What has been copied since the last call. The first time, waits for all of them. */
  take(): Op[] {
    const first = !this.seen.size;
    for (const name of this.names) {
      const texture = this.G[name]?.value as T.Texture | null;
      if (!texture?.image) throw new Error(`no image for ${name}`);
      if (this.seen.get(name) === texture.version || (this.busy && !first)) continue;
      this.seen.set(name, texture.version);
      const op = this.copy(name, texture, first);
      if (op instanceof Promise) {
        this.busy = true;
        op.then(
          (done) => this.ready.push(done),
          () => this.seen.delete(name),
        ).finally(() => (this.busy = false));
      } else this.ready.push(op);
    }
    return this.ready.splice(0);
  }
  private copy(name: string, texture: T.Texture, wait: boolean): Op | Promise<Op> {
    const { r, m } = this,
      { width, height } = texture.image as { width: number; height: number },
      redrawn = texture.isRenderTargetTexture && texture.version > 0,
      many = texture.generateMipmaps || texture.mipmaps!.length > 1,
      // smaller, the copy starts from a lighter level
      skip = many ? Math.max(0, Math.ceil(Math.log2(width / (redrawn ? WIDEST_REDRAWN : WIDEST)))) : 0,
      [w, h] = [width >> skip, Math.max(1, height >> skip)],
      levels = many ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1,
      whole = texture.type === T.UnsignedByteType && texture.colorSpace !== T.SRGBColorSpace,
      sizes = Array.from({ length: levels }, (_, l) => [Math.max(1, w >> l), Math.max(1, h >> l)]),
      length = sizes.reduce((n, [a, b]) => n + a * b * 4, 0),
      data = whole ? new Uint8Array(length) : new Uint16Array(length),
      target = r.getRenderTarget(),
      targets = sizes.map(([a, b], l) => {
        const to = new T.WebGLRenderTarget(a, b, {
          type: whole ? T.UnsignedByteType : T.HalfFloatType,
          depthBuffer: false,
        });
        m.uniforms.tFrom.value = texture;
        m.uniforms.uLevel.value = l + skip;
        blit(r, m, to);
        return to;
      });
    r.setRenderTarget(target);
    let at = 0;
    const parts = sizes.map(([a, b]) => data.subarray(at, (at += a * b * 4))),
      op: Op = { op: 'texture', name, width: w, height: h, levels, format: whole ? 'rgba8unorm' : 'rgba16float', data },
      done = () => {
        targets.forEach((to) => to.dispose());
        return op;
      };
    if (!wait)
      return Promise.all(
        targets.map((to, l) => r.readRenderTargetPixelsAsync(to, 0, 0, to.width, to.height, parts[l])),
      ).then(done);
    targets.forEach((to, l) => r.readRenderTargetPixels(to, 0, 0, to.width, to.height, parts[l]));
    return done();
  }
  dispose() {
    this.m.dispose();
  }
}
