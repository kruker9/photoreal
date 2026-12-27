import * as T from 'three';
import type { Level, Uniforms } from '../level';
import type { Stage, Draw } from './stage';
import { Lamps } from './lamps';
import { blit, FSV } from './textures';

const depthMap = (t: number, w = t) => {
  const rt = new T.WebGLRenderTarget(w, t, {
    format: T.RedFormat,
    type: T.UnsignedByteType,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  rt.depthTexture = new T.DepthTexture(w, t, T.FloatType);
  return rt;
};

/** Shadow maps: the sun on the level, the sun on the player, the flashlight and the point lights. */
export class Shadows {
  private sunRT: T.WebGLRenderTarget;
  private small: T.WebGLRenderTarget;
  private bodyRT: T.WebGLRenderTarget;
  private torchRT: T.WebGLRenderTarget;
  private copy: T.ShaderMaterial;
  private sunCam = new T.OrthographicCamera();
  private bodyCam = new T.OrthographicCamera(-1.45, 1.45, 1.45, -1.45, 0, 60);
  readonly lamps: Lamps;
  readonly torchCam = new T.PerspectiveCamera(74, 1, 0.06, 40);
  private last = new T.Vector3(9, 9, 9);
  private size: number;
  constructor(
    private r: T.WebGLRenderer,
    private G: Uniforms,
    private zone: Level['shadow'],
    test = false,
  ) {
    this.size = test ? 2048 : 4096;
    this.sunRT = depthMap(this.size);
    this.bodyRT = depthMap(test ? 512 : 1536);
    // left half: the flashlight; right half: the point lights. One texture, as a shader can only read sixteen
    const side = test ? 1024 : 2048;
    this.torchRT = depthMap(side, side * 2);
    this.torchRT.scissorTest = true;
    this.torchRT.viewport.set(0, 0, side, side);
    this.torchRT.scissor.set(0, 0, side, side);
    this.lamps = new Lamps(r, this.torchRT, G, side / 2);
    // lighter map for the air and the dust
    this.small = new T.WebGLRenderTarget(1024, 1024, {
      format: T.RedFormat,
      type: T.FloatType,
      depthBuffer: false,
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
    });
    this.copy = new T.ShaderMaterial({
      vertexShader: FSV,
      fragmentShader:
        'precision highp float;uniform highp sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(textureLod(t,vUv,0.).r,0.,0.,1.);}',
      uniforms: { t: { value: this.sunRT.depthTexture } },
      depthTest: false,
      depthWrite: false,
    });
    Object.assign(G, {
      uShadow: { value: this.sunRT.depthTexture },
      uShadowS: { value: this.small.texture },
      uShadowM: { value: new T.Matrix4() },
      uShadowInfo: { value: new T.Vector3(60, 100, 1 / this.size) },
      uTorchSh: { value: this.torchRT.depthTexture },
      uTorchM: { value: new T.Matrix4() },
      uBodySh: { value: this.bodyRT.depthTexture },
      uBodyM: { value: new T.Matrix4() },
      uBodyOn: { value: 0 },
    });
  }
  /** Materials that fill the image, to compile ahead. */
  get passes() {
    return [this.copy, this.lamps.resolve];
  }
  /** The world has changed, at a given place or everywhere: the maps it touches will be redone. */
  invalidate(place?: T.Vector3) {
    this.last.set(9, 9, 9);
    this.lamps.invalidate(place);
  }
  private fill(stage: Stage, rt: T.WebGLRenderTarget, cam: T.Camera, filter: (d: Draw) => boolean) {
    stage.depth(true);
    stage.show(filter, false, false);
    this.r.setRenderTarget(rt);
    this.r.clear();
    this.r.render(stage.scene, cam);
    stage.depth(false);
  }
  /** Sun map: redone only when the sun has moved. */
  sun(stage: Stage) {
    const { G, zone, sunCam: cam } = this,
      d = G.uSunDir.value as T.Vector3;
    if (d.distanceTo(this.last) < 4e-4) return;
    this.last.copy(d);
    const c = new T.Vector3(...(zone.center ?? [0, 1, 2].map((i) => (zone.min[i] + zone.max[i]) / 2)));
    cam.position.copy(c).addScaledVector(d, 90);
    if (d.y > 0.98) cam.up.set(0, 0, 1);
    else cam.up.set(0, 1, 0);
    cam.lookAt(c);
    cam.updateMatrixWorld(true);
    const iv = cam.matrixWorld.clone().invert(),
      b = new T.Box3(),
      v = new T.Vector3();
    for (const x of [zone.min[0], zone.max[0]])
      for (const y of [zone.min[1], zone.max[1]])
        for (const z of [zone.min[2], zone.max[2]]) b.expandByPoint(v.set(x, y, z).applyMatrix4(iv));
    const s = Math.max(b.max.x - b.min.x, b.max.y - b.min.y) / 2 + 0.3,
      mx = (b.min.x + b.max.x) / 2,
      my = (b.min.y + b.max.y) / 2;
    cam.left = mx - s;
    cam.right = mx + s;
    cam.bottom = my - s;
    cam.top = my + s;
    cam.near = -b.max.z - (zone.standoff ?? 55);
    cam.far = -b.min.z + 1;
    cam.updateProjectionMatrix();
    G.uShadowM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    G.uShadowInfo.value.set(2 * s, cam.far - cam.near, 1 / this.size);
    G.uRefl.value = 0;
    this.fill(stage, this.sunRT, cam, (q) => q.shadow && !!q.d);
    blit(this.r, this.copy, this.small);
  }
  /** Shadow of the player: its own map, tight around them. */
  body(stage: Stage, foot: T.Vector3, visible: (d: Draw) => boolean) {
    const { G, bodyCam: cam } = this,
      d = G.uSunDir.value as T.Vector3,
      c = new T.Vector3(foot.x, foot.y + 0.92, foot.z);
    cam.position.copy(c).addScaledVector(d, 1.6);
    if (d.y > 0.98) cam.up.set(0, 0, 1);
    else cam.up.set(0, 1, 0);
    cam.lookAt(c);
    cam.updateMatrixWorld(true);
    G.uBodyM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    G.uBodyOn.value = 1;
    G.uRefl.value = 0;
    this.fill(stage, this.bodyRT, cam, visible);
  }
  /** Shadows of the flashlight. */
  flashlight(stage: Stage, o: T.Vector3, dir: T.Vector3) {
    const cam = this.torchCam;
    cam.position.copy(o);
    cam.up.set(0, 1, 0);
    cam.lookAt(o.clone().add(dir));
    cam.updateMatrixWorld(true);
    this.G.uTorchM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    stage.batching.reach = { p: o, r: 16 };
    this.fill(stage, this.torchRT, cam, (d) =>
      d.body
        ? !!d.light && d.body === 1
        : !!d.d &&
          !d.far &&
          (!d.nearest || d.role === 'shadow') &&
          (!(d.o as T.InstancedMesh).isInstancedMesh || d.center.distanceTo(o) < 16),
    );
    stage.batching.reach = null;
  }
}
