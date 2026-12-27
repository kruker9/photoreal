import * as T from 'three';
import type { Uniforms } from '../level';
import { Body } from '../player/body';
import type { MaterialCompiler } from '../materials/compiler';
import type { Stage, Draw } from './stage';
import { VELOCITY, VELOCITY_VERT } from './glsl/vertex';
import type { Layers } from './textures';

/** The player's body in the image: the head only shows in shadows and reflections. */
export class Character {
  private frustum = new T.Frustum();
  private seen = new Set<number[][]>();
  private motion: Uniforms;
  /** Meshes of the velocity pass. */
  readonly scene = new T.Scene();
  private arm: { o: T.Mesh; g: number; b: number[][] }[];
  constructor(
    readonly body: Body,
    stage: Stage,
    compiler: MaterialCompiler,
    scans: Layers,
  ) {
    const uBones = { value: body.mats },
      { m, d } = compiler.body({ uBones, uSetA: { value: scans.A }, uSetB: { value: scans.B } });
    body.geo.forEach((g, i) => stage.addBody(new T.Mesh(g, m), m, d, { body: i + 1, light: true }));
    body.parts.forEach((v) => stage.addBody(new T.Mesh(v.geo, m), m, d, { body: v.g + 1, os: v.b }));
    this.motion = {
      uBones,
      uBones0: { value: body.prev },
      uVP: { value: new T.Matrix4() },
      uVP0: { value: new T.Matrix4() },
      tDep: { value: null },
    };
    this.scene.matrixWorldAutoUpdate = false;
    const mv = new T.ShaderMaterial({
      name: 'velocity',
      vertexShader: VELOCITY_VERT,
      fragmentShader: VELOCITY,
      uniforms: this.motion,
      side: T.DoubleSide,
    });
    this.arm = body.parts
      .filter((v) => v.g !== 1)
      .map((v) => {
        const o = new T.Mesh(v.geo, mv);
        o.frustumCulled = false;
        this.scene.add(o);
        return { o, g: v.g + 1, b: v.b };
      });
  }
  /** 1 body, 2 head, 3 hand holding the flashlight, 4 fist. */
  private inView(k: number, head: boolean) {
    const { held } = this.body;
    return k === 1 || (k === 2 && head) || (k === 3 && held) || (k === 4 && !held);
  }
  /** For shadows and reflections. */
  light = (d: Draw) => !!d.light && this.inView(d.body!, true);
  /** For the image: only the parts in view. */
  aimAt(cam: T.Camera) {
    this.frustum.setFromProjectionMatrix(
      new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
    );
    this.seen = new Set(this.body.parts.filter((v) => this.body.sees(v.b, this.frustum)).map((v) => v.b));
  }
  visible = (d: Draw, head: boolean) => !d.light && this.inView(d.body!, head) && this.seen.has(d.os!);
  /** On-screen velocity of the arms. before, after: projections without jitter. */
  velocities(r: T.WebGLRenderer, cam: T.Camera, depth: T.Texture, before: T.Matrix4, after: T.Matrix4) {
    const u = this.motion;
    u.tDep.value = depth;
    u.uVP0.value.copy(before);
    u.uVP.value.copy(after);
    for (const { o, g, b } of this.arm) o.visible = this.inView(g, false) && this.seen.has(b);
    r.render(this.scene, cam);
  }
}
