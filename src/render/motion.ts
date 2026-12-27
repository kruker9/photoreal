import * as T from 'three';
import type { Uniforms } from '../level';
import type { Mover } from './stage';
import { SOLID_VELOCITY_VERT, VELOCITY } from './glsl/vertex';

/** On-screen velocity of the moving parts: without it, temporal smoothing leaves a trail behind them. */
export class Motion {
  /** Meshes of this pass. */
  readonly scene = new T.Scene();
  private shared: Uniforms = {
    uVP: { value: new T.Matrix4() },
    uVP0: { value: new T.Matrix4() },
    tDep: { value: null },
  };
  private parts: { mover: Mover; before: T.Matrix4; meshes: T.Mesh[] }[];
  constructor(movers: Iterable<Mover>) {
    this.scene.matrixWorldAutoUpdate = false;
    this.parts = [...movers]
      .filter((m) => !m.piece.copies)
      .map((mover) => {
        const before = mover.matrix.clone(),
          material = new T.ShaderMaterial({
            name: 'part velocity',
            vertexShader: SOLID_VELOCITY_VERT,
            fragmentShader: VELOCITY,
            uniforms: { ...this.shared, uNow: { value: mover.matrix }, uBefore: { value: before } },
            side: T.DoubleSide,
          }),
          meshes = mover.meshes.map(({ o }) => new T.Mesh(o.geometry, material));
        for (const o of meshes) {
          o.frustumCulled = false;
          this.scene.add(o);
        }
        return { mover, before, meshes };
      });
  }
  /** before, after: projections without jitter. cut: the camera has jumped, nothing is compared. */
  render(r: T.WebGLRenderer, cam: T.Camera, depth: T.Texture, before: T.Matrix4, after: T.Matrix4, cut: boolean) {
    let any = false;
    for (const { mover, before: b, meshes } of this.parts) {
      const moved = !cut && !mover.matrix.equals(b);
      any ||= moved;
      meshes.forEach((o, i) => {
        o.visible = moved;
        o.geometry = mover.meshes[i].o.geometry;
      });
    }
    if (any) {
      this.shared.tDep.value = depth;
      this.shared.uVP0.value.copy(before);
      this.shared.uVP.value.copy(after);
      r.render(this.scene, cam);
    }
    for (const { mover, before: b } of this.parts) b.copy(mover.matrix);
  }
}
