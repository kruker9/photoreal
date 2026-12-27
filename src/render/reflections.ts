import * as T from 'three';
import type { Level, Mirror, Uniforms } from '../level';
import { jitter } from './jitter';
import type { Stage, Draw } from './stage';

const black = () => {
  const c = new T.CubeTexture(
    Array.from({ length: 6 }, () => {
      const t = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
      t.needsUpdate = true;
      return t;
    }) as any,
  );
  c.needsUpdate = true;
  return c;
};
const BIAS = new T.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
const UP = new T.Vector3(0, 1, 0);
/** Margin around the visible part of a mirror, because waves shift the reflection. */
const MARGIN = [0.03, 0.11];

/** Ambient reflection (cube captured in the middle of the level) and two planar mirrors: 0 wet floors, 1 water. */
export class Reflections {
  /** The two mirrors share a texture, one layer each. */
  private plan: { value: T.Texture | null } = { value: null };
  private toPlan = [0, 1].map(() => ({ value: new T.Matrix4() }));
  readonly mirrors: (Mirror | null)[];
  private cube: T.WebGLCubeRenderTarget;
  private camCube: T.CubeCamera;
  private black = black();
  private cam = new T.PerspectiveCamera();
  private pl = new T.Plane();
  private c = new T.Vector4();
  private q = new T.Vector4();
  private cd = [1, 1, 0, 0];
  private phase = 0;
  /** Exposure of the outdoors in the ambient reflection. */
  outdoors = 1;
  /** Images rendered by each mirror. */
  private count = [0, 0];
  constructor(
    private r: T.WebGLRenderer,
    private G: Uniforms,
    level: Level,
    test = false,
  ) {
    this.cube = new T.WebGLCubeRenderTarget(test ? 128 : 256, {
      type: T.HalfFloatType,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    });
    this.camCube = new T.CubeCamera(0.1, 200, this.cube);
    G.uEnv = { value: this.cube.texture };
    G.uEnvPos = { value: new T.Vector3(...level.reflectionProbe) };
    const { water, mirrors } = level;
    this.mirrors = [
      mirrors?.puddles ?? null,
      mirrors?.water ?? (water ? { y: water.y, cells: water.sheets.map((n) => [...n.slice(0, 4), 9]) } : null),
    ];
  }
  /** Uniforms read by the materials. */
  get uniforms(): Uniforms {
    return { uPlan: this.plan, uPlanM0: this.toPlan[0], uPlanM1: this.toPlan[1] };
  }

  /** Refreshes the ambient reflection, whole or one face at a time to avoid any hitch. */
  ambience(stage: Stage, face = -1) {
    const { G, r, camCube, cube } = this,
      before = {
        outdoors: G.uOutdoorExposure.value,
        indoors: G.uIndoorExposure.value,
        n: G.uCapN.value,
        env: G.uEnv.value,
      },
      flashlight = G.uTorchCol.value.clone();
    camCube.position.copy(G.uEnvPos.value);
    camCube.updateMatrixWorld(true);
    G.uOutdoorExposure.value = this.outdoors;
    G.uIndoorExposure.value = 1;
    G.uTorchCol.value.set(0, 0, 0);
    G.uCapN.value = 0;
    G.uRefl.value = 1;
    G.uClipY.value = -99;
    G.uEnv.value = this.black;
    stage.show((d) => d.role === 'reflection' || (!d.nearest && !d.body && !d.idle?.()), 'panes', true);
    if (face < 0) camCube.update(r, stage.scene);
    else {
      r.setRenderTarget(cube, face);
      r.clear();
      r.render(stage.scene, camCube.children[face] as T.Camera);
    }
    G.uEnv.value = before.env;
    G.uRefl.value = 0;
    G.uTorchCol.value.copy(flashlight);
    G.uCapN.value = before.n;
    G.uOutdoorExposure.value = before.outdoors;
    G.uIndoorExposure.value = before.indoors;
  }

  /**
   * The near plane of the reflection camera lies on the mirror: nothing to discard in the materials, the GPU culls
   * ahead.
   */
  private oblique(y: number) {
    const { cam: c, pl, c: C, q: Q } = this;
    pl.set(UP, -y).applyMatrix4(c.matrixWorldInverse);
    C.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant);
    const e = c.projectionMatrix.elements;
    Q.set((Math.sign(C.x) + e[8]) / e[0], (Math.sign(C.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    C.multiplyScalar(2 / C.dot(Q));
    e[2] = C.x;
    e[6] = C.y;
    e[10] = C.z + 1;
    e[14] = C.w;
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  }

  /** Rectangle of the image where the cells of a mirror show. False if none. */
  private bounds(i: number, eye: T.Vector3) {
    const { cd } = this,
      { y, cells, open } = this.mirrors[i]!,
      e = this.toPlan[i].value.elements,
      threshold = 0.55 - this.G.uWet.value * 0.12,
      m = MARGIN[i],
      W = 0.05,
      closed = open ? !open(eye) : false;
    cd[0] = cd[1] = 1;
    cd[2] = cd[3] = 0;
    for (const c of cells) {
      if (c[4] < threshold || (c[5] && closed)) continue;
      let a0 = 1e9,
        b0 = 1e9,
        a1 = -1e9,
        b1 = -1e9,
        px = 0,
        py = 0,
        pw = 0;
      const see = (u: number, v: number) => {
        a0 = Math.min(a0, u);
        a1 = Math.max(a1, u);
        b0 = Math.min(b0, v);
        b1 = Math.max(b1, v);
      };
      for (let k = 0; k < 5; k++) {
        const x = c[k === 1 || k === 2 ? 2 : 0],
          z = c[k === 2 || k === 3 ? 3 : 1],
          qx = e[0] * x + e[4] * y + e[8] * z + e[12],
          qy = e[1] * x + e[5] * y + e[9] * z + e[13],
          qw = e[3] * x + e[7] * y + e[11] * z + e[15];
        // edge cut by the plane of the eye
        if (k && qw > W !== pw > W) {
          const t = (W - pw) / (qw - pw);
          see((px + (qx - px) * t) / W, (py + (qy - py) * t) / W);
        }
        if (qw > W) see(qx / qw, qy / qw);
        px = qx;
        py = qy;
        pw = qw;
      }
      if (a1 < -m || a0 > 1 + m || b1 < -m || b0 > 1 + m) continue;
      cd[0] = Math.min(cd[0], a0 - m);
      cd[1] = Math.min(cd[1], b0 - m);
      cd[2] = Math.max(cd[2], a1 + m);
      cd[3] = Math.max(cd[3], b1 + m);
    }
    for (let k = 0; k < 4; k++) cd[k] = Math.min(1, Math.max(0, cd[k]));
    return cd[2] > cd[0] && cd[3] > cd[1];
  }

  /** Renders a mirror. False if it is not visible. */
  private mirror(i: number, stage: Stage, eye: T.Camera, t: T.WebGLArrayRenderTarget, body: (d: Draw) => boolean) {
    const { cam, G, r, plan, cd } = this,
      { y, cells } = this.mirrors[i]!,
      p = eye.position.clone(),
      fw = new T.Vector3(0, 0, -1).applyQuaternion(eye.quaternion),
      up = new T.Vector3(0, 1, 0).applyQuaternion(eye.quaternion);
    p.y = 2 * y - p.y;
    fw.y *= -1;
    up.y *= -1;
    cam.position.copy(p);
    cam.up.copy(up);
    cam.lookAt(p.clone().add(fw));
    // its own jitter, in pixels of the reflection: smoothed over time, the reflection is sharp and free of stripes
    jitter(cam.projectionMatrix.copy(eye.projectionMatrix), this.count[i]++, t.width, t.height);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld(true);
    this.toPlan[i].value.multiplyMatrices(BIAS, cam.projectionMatrix).multiply(cam.matrixWorldInverse);
    if (cells.length && !this.bounds(i, eye.position)) return false;
    t.scissorTest = !!cells.length;
    if (t.scissorTest) {
      const x = Math.floor(cd[0] * t.width),
        v = Math.floor(cd[1] * t.height);
      t.scissor.set(x, v, Math.ceil(cd[2] * t.width) - x, Math.ceil(cd[3] * t.height) - v);
    }
    this.oblique(y - 0.01);
    plan.value = null; // no reading from the texture being drawn
    G.uRefl.value = 1;
    G.uClipY.value = y - 0.01;
    stage.show((d) => (d.body ? body(d) : d.role === 'reflection' || (!d.nearest && !d.idle?.())), 'panes', true);
    r.setRenderTarget(t, i);
    r.clear();
    r.render(stage.scene, cam);
    G.uRefl.value = 0;
    G.uClipY.value = -99;
    plan.value = t.texture;
    return true;
  }

  /** The mirrors worth rendering from here: both at first, then one out of two every frame. */
  render(stage: Stage, eye: T.Camera, target: T.WebGLArrayRenderTarget, all: boolean, body: (d: Draw) => boolean) {
    const useful = [0, 1].filter((i) => {
        const m = this.mirrors[i];
        return m && (m.active ? m.active(eye.position) : eye.position.y > m.y);
      }),
      draw = (i: number) => this.mirror(i, stage, eye, target, body);
    if (all) useful.forEach(draw);
    else if (useful.length === 2) {
      this.phase ^= 1;
      if (!draw(this.phase)) draw((this.phase ^= 1));
    } else if (useful.length) draw(useful[0]);
  }
}
