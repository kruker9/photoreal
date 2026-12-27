import * as T from 'three';
import { download } from '../files';
import type { Player } from './player';

type Head = {
  bones: string[];
  rest: number[][];
  eye: number[];
  flashlight: number[][];
  main: Record<string, number[][]>;
  groups: number[][];
  parts: { g: number; s: number; c: number; b: number[][] }[];
  nv: number;
  ni: number;
};
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  smooth = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
/** Orthonormal frame: y along d, x as close as possible to h. */
function basis(d: T.Vector3, h: T.Vector3) {
  const y = d.clone().normalize(),
    x = h.clone().addScaledVector(y, -h.dot(y)).normalize(),
    z = new T.Vector3().crossVectors(x, y);
  return new T.Matrix4().makeBasis(x, y, z);
}
const rotOf = (to: T.Matrix4, from: T.Matrix4) =>
  new T.Quaternion().setFromRotationMatrix(to.clone().multiply(from.clone().transpose()));
const X = V(1),
  Y = V(0, 1),
  qx = (a: number) => new T.Quaternion().setFromAxisAngle(X, a),
  qy = (a: number) => new T.Quaternion().setFromAxisAngle(Y, a);

/**
 * The player's full body: skeleton animated by computation (stride, ground contacts, arms), without any animation
 * clip. Body frame: x to its left, y up, z in front, in metres of the model.
 */
export class Body {
  /**
   * geo: whole and lightened parts (shadows, reflections); parts: regions of the body in full detail, drawn only when
   * in view.
   */
  geo: T.BufferGeometry[] = [];
  parts: { g: number; geo: T.BufferGeometry; b: number[][] }[] = [];
  bones: T.Matrix4[];
  mats: Float32Array;
  prev: Float32Array;
  H: Head;
  k: number;
  lampPos = V();
  lampDir = V(0, 0, -1);
  private B: Record<string, number> = {};
  private yaw = 0;
  private first = true;
  private foot = [0, 1].map(() => ({ p: V(), yaw: 0, t: 1, a: V(), b: V(), ya: 0, yb: 0 }));
  private torchK = 0;
  private runK = 0;
  private aim = V(0, 0, -1);
  private pull = 0;
  private sway = new T.Vector2();
  private swayV = new T.Vector2();
  private lastYaw = 0;
  private lastPitch = 0;
  private air = 0;
  static async load(url: string) {
    return new Body(await download(url));
  }
  constructor(d: ArrayBuffer) {
    const n = new DataView(d).getUint32(0, true),
      H = (this.H = JSON.parse(new TextDecoder().decode(new Uint8Array(d, 4, n))) as Head);
    let o = 4 + n;
    const nv = H.nv;
    const f = (k: number) => {
        const a = new Float32Array(d, o, nv * k);
        o += nv * k * 4;
        return a;
      },
      b = <A>(C: new (b: ArrayBuffer, o: number, n: number) => A, k: number) => {
        const a = new C(d, o, nv * k);
        o += nv * k;
        return a;
      };
    const pos = f(3),
      uv = f(2),
      nor = b(Int8Array, 4),
      bi = b(Uint8Array, 4),
      bw = b(Uint8Array, 4),
      mt = b(Uint8Array, 4),
      ix = new Uint32Array(d, o, H.ni);
    const at: [string, T.BufferAttribute][] = [
        ['position', new T.BufferAttribute(pos, 3)],
        ['uv', new T.BufferAttribute(uv, 2)],
        ['normal', new T.BufferAttribute(nor, 4, true)],
        ['skI', new T.BufferAttribute(bi, 4)],
        ['skW', new T.BufferAttribute(bw, 4, true)],
        ['mt', new T.BufferAttribute(mt, 4)],
      ],
      I = new T.BufferAttribute(ix, 1);
    const mk = (s: number, c: number) => {
      const g = new T.BufferGeometry();
      for (const [k, a] of at) g.setAttribute(k, a);
      g.setIndex(I);
      g.setDrawRange(s, c);
      g.boundingSphere = new T.Sphere(V(), 1e3);
      return g;
    };
    for (const [s, c] of H.groups) this.geo.push(mk(s, c));
    for (const p of H.parts) this.parts.push({ g: p.g, geo: mk(p.s, p.c), b: p.b });
    H.bones.forEach((q, i) => (this.B[q] = i));
    this.bones = H.bones.map(() => new T.Matrix4());
    this.mats = new Float32Array(16 * H.bones.length);
    this.prev = new Float32Array(16 * H.bones.length);
    this.k = 1.66 / H.eye[1];
  }
  /** A region is out of view if, for one same edge of the image, all the spheres of its bones are outside. */
  sees(b: number[][], F: T.Frustum) {
    const M = this.mats;
    for (const { normal: n, constant } of F.planes) {
      let outside = true;
      for (const [i, x, y, z, r] of b) {
        const o = i * 16,
          X = M[o] * x + M[o + 4] * y + M[o + 8] * z + M[o + 12],
          Y = M[o + 1] * x + M[o + 5] * y + M[o + 9] * z + M[o + 13],
          Z = M[o + 2] * x + M[o + 6] * y + M[o + 10] * z + M[o + 14];
        if (n.x * X + n.y * Y + n.z * Z + constant > -r * this.k) {
          outside = false;
          break;
        }
      }
      if (outside) return false;
    }
    return true;
  }
  private r(n: string) {
    return V(...(this.H.rest[this.B[n]] as [number, number, number]));
  }
  /** Two segments towards a target, bent on the side of pole. Returns the middle joint and the target reached. */
  private ik(a: T.Vector3, t: T.Vector3, l0: number, l1: number, pole: T.Vector3): [T.Vector3, T.Vector3] {
    const d = t.clone().sub(a),
      L = Math.min(Math.max(d.length(), Math.abs(l0 - l1) + 0.02), (l0 + l1) * 0.998);
    d.normalize();
    const c = (l0 * l0 + L * L - l1 * l1) / (2 * l0 * L),
      s = Math.sqrt(Math.max(0, 1 - c * c)),
      p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
    return [
      a
        .clone()
        .addScaledVector(d, c * l0)
        .addScaledVector(p, s * l0),
      a.clone().addScaledVector(d, L),
    ];
  }
  private set(n: string, q: T.Quaternion, p: T.Vector3) {
    const i = this.B[n],
      r = this.H.rest[i];
    this.bones[i].compose(p, q, V(1, 1, 1)).multiply(new T.Matrix4().makeTranslation(-r[0], -r[1], -r[2]));
  }
  update(dt: number, pl: Player, cam: T.PerspectiveCamera, torch: boolean, still = false) {
    const K = this.k,
      A = Math.min(1.45, pl.amp),
      sp = Math.hypot(pl.vel.x, pl.vel.z),
      run = smooth(2.6, 4.2, sp);
    this.runK += (run - this.runK) * (1 - Math.exp(-dt * 7));
    this.torchK = Math.min(1, Math.max(0, this.torchK + (torch ? dt : -dt) / 0.42));
    this.air += ((pl.grounded || pl.ladder ? 0 : 1) - this.air) * (1 - Math.exp(-dt * 10));
    if (still) {
      this.torchK = torch ? 1 : 0;
      this.runK = run;
    }
    // orientation of the hips: follows the gaze with a delay when standing
    const view = pl.yaw,
      wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
    if (this.first) {
      this.yaw = view;
      this.lastYaw = view;
      this.lastPitch = pl.pitch;
    }
    let dy = wrap(view - this.yaw);
    const lim = 0.55 * (1 - Math.min(1, A * 2));
    if (Math.abs(dy) > lim) this.yaw += (dy - Math.sign(dy) * lim) * (1 - Math.exp(-dt * 12));
    dy = wrap(view - this.yaw);
    const wy = wrap(view - this.lastYaw) / Math.max(dt, 0.001),
      wp = (pl.pitch - this.lastPitch) / Math.max(dt, 0.001);
    this.lastYaw = view;
    this.lastPitch = pl.pitch;
    this.swayV.x += ((-T.MathUtils.clamp(wy, -4, 4) * 0.035 - this.sway.x) * 130 - this.swayV.x * 17) * dt;
    this.swayV.y += ((-T.MathUtils.clamp(wp, -4, 4) * 0.03 - this.sway.y) * 130 - this.swayV.y * 17) * dt;
    this.sway.x += this.swayV.x * dt;
    this.sway.y += this.swayV.y * dt;
    const toM = new T.Quaternion().setFromAxisAngle(Y, -(this.yaw + Math.PI)),
      root = V(pl.pos.x, pl.pos.y, pl.pos.z),
      c = cam.position.clone().sub(root).applyQuaternion(toM).divideScalar(K),
      down = -Math.min(0, pl.pitch),
      cr = pl.crouch,
      // eyes on the floor: the chest comes forward and the hands in front of the hips, or only the legs would show
      low = smooth(0.6, 1.35, down);
    // torso: the neck follows the camera, the chest leans when running and when looking down
    const lean = 0.13 * this.runK * Math.min(1, A) + 0.62 * cr + 0.05 * A,
      qv = qy(dy),
      neck0 = this.r('neck'),
      eye0 = V(...(this.H.eye as [number, number, number])),
      pit = T.MathUtils.clamp(-pl.pitch, -0.9, 1.5);
    const ph = pl.phase * Math.PI,
      sw = Math.sin(ph),
      tw = sw * 0.1 * Math.min(1.2, A),
      qHip = qy(-tw * 0.6).multiply(qx(lean * 0.25)),
      qSp = qy(dy * 0.35).multiply(qx(lean * 0.6 + down * 0.06)),
      qCh = qy(dy * 0.7 + tw).multiply(qx(lean + down * 0.12 - 0.06 * cr)),
      qHead = qv.clone().multiply(qx(pit));
    const neck = c
      .clone()
      .sub(
        eye0
          .clone()
          .sub(neck0)
          .applyQuaternion(qv.clone().multiply(qx(pit * 0.62))),
      )
      .add(V(0, -0.012, -0.035 - 0.03 * down + 0.06 * low).applyQuaternion(qv));
    const chest = neck.clone().sub(neck0.clone().sub(this.r('chest')).applyQuaternion(qCh)),
      spine = chest.clone().sub(this.r('chest').sub(this.r('spine')).applyQuaternion(qSp)),
      hips = spine.clone().sub(this.r('spine').sub(this.r('hips')).applyQuaternion(qHip));
    hips.x += Math.cos(ph) * 0.012 * A;
    const P: Record<string, [T.Quaternion, T.Vector3]> = {
      hips: [qHip, hips],
      spine: [qSp, spine],
      chest: [qCh, chest],
      neck: [qCh.clone().slerp(qHead, 0.5), neck],
      head: [
        qHead,
        neck.clone().add(
          this.r('head')
            .sub(neck0)
            .applyQuaternion(qv.clone().multiply(qx(pit * 0.62))),
        ),
      ],
    };
    const vl = V(pl.vel.x, 0, pl.vel.z).applyQuaternion(toM).divideScalar(K),
      vd = sp > 0.05 ? vl.clone().normalize() : V(0, 0, 1),
      mv = Math.min(1, A),
      g0 = pl.pos.y,
      W2 = new T.Quaternion().setFromAxisAngle(Y, this.yaw + Math.PI);
    ['L', 'R'].forEach((s, i) => {
      const sd = i ? -1 : 1;
      // ---- leg: foot planted on the ground, then swing; the cadence comes from the distance covered ----
      const hipJ = P.hips[1].clone().add(
          this.r('thigh' + s)
            .sub(this.r('hips'))
            .applyQuaternion(qHip),
        ),
        u = (((pl.phase / 2 + (i ? 0.5 : 0)) % 1) + 1) % 1,
        D = 0.6 - 0.22 * this.runK,
        step = (pl.phase - pl.phase + (this.runK * 1.18 + (1 - this.runK) * 0.78)) / K,
        S = step * 2 * D * (1 - 0.25 * this.runK);
      let z: number,
        lift = 0,
        roll = 0;
      if (u < D) {
        const t = u / D;
        z = S * (0.5 - t);
        roll = 0.3 * smooth(0.16, 0, t) * mv - 0.75 * smooth(0.62, 1, t) * mv;
      } else {
        const t = (u - D) / (1 - D),
          e = t * t * (3 - 2 * t);
        z = S * (e - 0.5);
        lift =
          Math.sin(Math.PI * Math.min(1, t * 1.05)) * (0.055 + 0.19 * this.runK) * mv +
          0.1 * this.runK * smooth(0.0, 0.3, t) * smooth(0.75, 0.3, t);
        roll =
          (-0.75 * smooth(0.5, 0, t) -
            0.5 * this.runK * smooth(0, 0.3, t) * smooth(0.8, 0.3, t) +
            0.3 * smooth(0.6, 1, t)) *
          mv;
      }
      const F = this.foot[i],
        idle = V(sd * 0.105, 0, i ? 0.07 : -0.05),
        gait = V(sd * (0.085 - 0.03 * this.runK), 0, 0.0).addScaledVector(vd, z - 0.02),
        wY = F.yaw;
      const wIdle = idle
        .clone()
        .add(V(hips.x, 0, hips.z * 0.5))
        .multiplyScalar(K)
        .applyQuaternion(W2)
        .add(root);
      if (this.first || still) {
        F.p.copy(wIdle);
        F.yaw = this.yaw;
        F.t = 1;
      }
      if (mv > 0.12) {
        F.p.copy(gait.clone().multiplyScalar(K).applyQuaternion(W2).add(root));
        F.yaw = this.yaw;
        F.t = 1;
      } else if (
        F.t >= 1 &&
        this.foot[1 - i].t >= 1 &&
        (Math.hypot(F.p.x - wIdle.x, F.p.z - wIdle.z) > 0.13 || Math.abs(wrap(F.yaw - this.yaw)) > 0.42)
      ) {
        F.t = 0;
        F.a.copy(F.p);
        F.b.copy(wIdle);
        F.ya = F.yaw;
        F.yb = F.yaw + wrap(this.yaw - F.yaw) * 1.12;
      }
      let il = 0;
      if (F.t < 1) {
        F.t = Math.min(1, F.t + dt / 0.3);
        const e = smooth(0, 1, F.t);
        F.p.lerpVectors(F.a, F.b, e);
        F.yaw = F.ya + (F.yb - F.ya) * e;
        il = Math.sin(Math.PI * F.t) * 0.06;
      }
      void wY;
      const w = F.p.clone(),
        gy = pl.ground(w.x, w.z, pl.pos.y),
        gh = gy > g0 - 0.5 && gy < g0 + 0.42 ? gy : g0;
      const mix = smooth(0, 0.35, mv),
        L0 = w.sub(root).applyQuaternion(toM).divideScalar(K);
      void mix;
      const r_ = -roll,
        ank = V(
          L0.x,
          (gh - g0) / K + this.r('foot' + s).y + lift + il + Math.max(0, r_) * 0.11 + Math.max(0, -r_) * 0.03,
          L0.z + Math.max(0, r_) * 0.03,
        );
      if (this.air > 0.01)
        ank.lerp(V(hipJ.x + sd * 0.02, hipJ.y - 0.66 + (i ? 0.08 : 0), hipJ.z + (i ? 0.16 : -0.12)), this.air);
      if (pl.wade > 0) ank.y = Math.min(ank.y, hipJ.y - 0.35);
      const fy = wrap(F.yaw - this.yaw),
        th = this.r('thigh' + s),
        sh = this.r('shin' + s),
        ft = this.r('foot' + s),
        pole = V(sd * 0.16, 0, 1).applyQuaternion(qy(fy * 0.6)),
        [kn, an] = this.ik(hipJ, ank, th.distanceTo(sh), sh.distanceTo(ft), pole);
      const hx = X.clone().applyQuaternion(qy(fy * 0.5)),
        n0 = new T.Vector3().crossVectors(pole, an.clone().sub(hipJ)).normalize().negate();
      if (n0.dot(hx) < 0) n0.negate();
      const qT = rotOf(basis(kn.clone().sub(hipJ), n0), basis(sh.clone().sub(th), X)),
        qS = rotOf(basis(an.clone().sub(kn), n0), basis(ft.clone().sub(sh), X)),
        qF = qy(fy + sd * 0.06).multiply(qx(r_ + this.air * 0.5));
      P['thigh' + s] = [qT, hipJ];
      P['thigh2' + s] = [
        qT,
        hipJ.clone().add(
          this.r('thigh2' + s)
            .sub(th)
            .applyQuaternion(qT),
        ),
      ];
      P['shin' + s] = [qS, kn];
      P['foot' + s] = [qF, an];
      P['toe' + s] = [
        qF.clone().multiply(qx(-Math.max(0, r_) * 0.75)),
        an.clone().add(
          this.r('toe' + s)
            .sub(ft)
            .applyQuaternion(qF),
        ),
      ];
      // ---- arms ----
      const a = -sw * sd,
        cl = this.r('clav' + s),
        ua = this.r('uarm' + s),
        fa = this.r('farm' + s),
        ha = this.r('hand' + s),
        RK = this.runK * mv,
        qC = qCh
          .clone()
          .multiply(new T.Quaternion().setFromAxisAngle(Y, -sd * a * 0.12 * mv * (1 + RK)))
          .multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), sd * -0.03)),
        clP = chest.clone().add(cl.clone().sub(this.r('chest')).applyQuaternion(qCh)),
        S0 = clP.clone().add(ua.clone().sub(cl).applyQuaternion(qC));
      const rest = V(sd * 0.1, -0.465 + 0.04 * low, 0.07 + 0.17 * a * mv + 0.12 * low),
        e = (a + 1) / 2,
        fwd = V(
          -sd * (0.01 + 0.055 * e),
          -0.2 + (0.25 - 0.3 * smooth(0.45, 1.1, down)) * smooth(0.25, 1, e),
          0.02 + 0.35 * smooth(0, 0.85, e),
        ),
        bk = V(sd * 0.07, -0.27, -0.1),
        runP = bk.clone().lerp(fwd, smooth(0, 0.8, e));
      let tgt = rest.lerp(runP, RK).applyQuaternion(qy(dy * 0.85));
      tgt.add(S0);
      if (this.air > 0.01) tgt.lerp(S0.clone().add(V(sd * 0.22, -0.3, 0.2)), this.air * 0.8);
      if (pl.ladder) tgt = S0.clone().add(V(0, 0.12 + 0.16 * a, 0.36));
      const pol = V(sd * (0.55 + 0.2 * RK), -0.5, -0.75).applyQuaternion(qv);
      let hq: T.Quaternion | null = null;
      const [d0, t0, n0_] = this.H.main[s].map((q) => V(...(q as [number, number, number])));
      if (i && this.torchK > 0.001) {
        // the hand holds the flashlight in front and points it where the player looks
        const want = V(0, 0, -1).applyQuaternion(cam.quaternion);
        this.aim.copy(want);
        const back = this.probe(pl, cam.position, want);
        this.pull += (back - this.pull) * (1 - Math.exp(-dt * 14));
        const cq = cam.quaternion.clone(),
          b = V(
            0.185 + 0.06 * smooth(0.55, 1.3, -pl.pitch) + this.sway.x * 0.5 + Math.cos(ph) * 0.008 * A,
            -0.215 +
              0.36 * smooth(0.55, 1.3, -pl.pitch) +
              this.sway.y * 0.5 -
              Math.abs(Math.sin(ph)) * 0.012 * A -
              0.03 * this.runK,
            -0.36 + 0.02 * smooth(0.55, 1.3, -pl.pitch) + this.pull * 0.3 + this.runK * 0.03,
          ),
          far = Math.min(7, (cam.position.y - pl.pos.y) / Math.max(0.05, -want.y)),
          aim = V(-b.x, -b.y, -far - b.z).normalize();
        const belt = S0.clone().add(V(sd * 0.05, -0.47, -0.1).applyQuaternion(qv));
        const h = b.applyQuaternion(cq).add(cam.position).sub(root).applyQuaternion(toM).divideScalar(K);
        if (this.torchK < 0.42) tgt.lerp(belt, smooth(0, 0.42, this.torchK));
        else tgt.copy(belt).lerp(h, smooth(0.42, 1, this.torchK));
        const dir = V(aim.x / -aim.z - this.sway.x * 0.55, aim.y / -aim.z + this.sway.y * 0.55, -1)
            .normalize()
            .applyQuaternion(cam.quaternion)
            .applyQuaternion(toM),
          ga = V(...(this.H.flashlight[1] as [number, number, number])),
          up = V(-1, 0.32, 0.0).normalize().applyQuaternion(cam.quaternion).applyQuaternion(toM);
        hq = rotOf(basis(dir, up), basis(ga, n0_));
      }
      const [el, wr] = this.ik(S0, tgt, ua.distanceTo(fa), fa.distanceTo(ha), pol),
        hin = new T.Vector3().crossVectors(el.clone().sub(S0), wr.clone().sub(el));
      if (hin.length() < 1e-5) hin.copy(X);
      hin.normalize();
      const h0 = new T.Vector3().crossVectors(fa.clone().sub(ua), ha.clone().sub(fa)).normalize(),
        qU = rotOf(basis(el.clone().sub(S0), hin), basis(fa.clone().sub(ua), h0)),
        fd = wr.clone().sub(el).normalize(),
        qA = rotOf(basis(fd, hin), basis(ha.clone().sub(fa), h0));
      // hand in line with the forearm, thumb up
      const tu = V(-sd * 0.35, 0.9, 0.25).applyQuaternion(qv),
        nat = rotOf(basis(fd.clone().add(V(-sd * 0.08, -0.05, 0)), tu), basis(d0, t0));
      const qH = hq ? nat.clone().slerp(hq, smooth(0.42, 0.85, this.torchK)) : nat;
      const rel = qH.clone().multiply(qA.clone().invert()),
        tws = 2 * Math.atan2(rel.x * fd.x + rel.y * fd.y + rel.z * fd.z, rel.w),
        tq = (k: number) => new T.Quaternion().setFromAxisAngle(fd, wrap(tws) * k).multiply(qA);
      P['clav' + s] = [qC, clP];
      P['uarm' + s] = [qU, S0];
      P['uarm2' + s] = [
        qU,
        S0.clone().add(
          this.r('uarm2' + s)
            .sub(ua)
            .applyQuaternion(qU),
        ),
      ];
      const q1 = tq(0.18),
        q2 = tq(0.62);
      P['farm' + s] = [q1, el];
      P['farm2' + s] = [q2, el.clone().addScaledVector(fd, this.r('farm2' + s).distanceTo(fa))];
      P['hand' + s] = [qH, wr];
    });
    const M = new T.Matrix4().compose(root, W2, V(K, K, K));
    for (const [n, [q, p]] of Object.entries(P)) {
      this.set(n, q, p);
      this.bones[this.B[n]].premultiply(M);
    }
    this.prev.set(this.mats);
    this.bones.forEach((m, i) => m.toArray(this.mats, i * 16));
    if (this.first) this.prev.set(this.mats);
    this.first = false;
    const hm = this.bones[this.B.handR];
    this.lampPos.set(...(this.H.flashlight[0] as [number, number, number])).applyMatrix4(hm);
    this.lampDir.set(...(this.H.flashlight[1] as [number, number, number])).transformDirection(hm);
  }
  reset() {
    this.first = true;
  }
  /** The flashlight is in hand (otherwise on the belt). */
  get held() {
    return this.torchK >= 0.42;
  }
  /** The flashlight is raised: it can light up. */
  get up() {
    return this.torchK > 0.7;
  }
  /** How far the hand pulls back when a wall is too close, 0 to 1. */
  private probe(pl: Player, o: T.Vector3, d: T.Vector3) {
    for (let t = 0.3; t < 0.95; t += 0.08) {
      const x = o.x + d.x * t,
        y = o.y + d.y * t,
        z = o.z + d.z * t;
      for (const b of pl.near(x, z, 0.01))
        if (x > b.min[0] && x < b.max[0] && y > b.min[1] && y < b.max[1] && z > b.min[2] && z < b.max[2])
          return Math.min(1, (0.95 - t) / 0.6);
    }
    return 0;
  }
}
