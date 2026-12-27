import * as T from 'three';
import { splitByZone, merge, type Pose } from '../geometry/batches';
import type { Decal, Instances, Level, World, MovingPart, Uniforms } from '../level';
import { DECALS, type MaterialCompiler } from '../materials/compiler';
import { FADE } from './fade';
import { Crowd } from './crowd';
import { waterSurface, GLASS } from './glsl/water';
import { SKY_VERT, vertexShader } from './glsl/vertex';
import { SKY_FRAG } from './landscape';
import { dust } from './dust';

/** One draw call. */
export interface Draw {
  o: T.Mesh;
  /** Material of the image, then of the depth (shadows and first pass). */
  m: T.Material;
  d: T.Material | null;
  /** Distance beyond which it is no longer drawn; 0: always drawn, reflections included. */
  nearest: number;
  shadow: boolean;
  center: T.Vector3;
  /** Merged batches, used only by the shadows or only by the reflections. */
  role?: 'shadow' | 'reflection';
  far?: boolean;
  /** Part of the character: 1 body, 2 head, 3 hand holding the flashlight, 4 fist. */
  body?: number;
  light?: boolean;
  os?: number[][];
}

/** Moving part placed in the world. */
export class Mover {
  /** Current placement. */
  readonly matrix = new T.Matrix4();
  constructor(
    readonly piece: MovingPart,
    private batches: { o: T.InstancedMesh; e: Draw }[],
    private middle: T.Vector3,
    private notify: (m: Mover) => void,
  ) {}
  /** Middle of the part at its current placement. */
  get center() {
    return this.middle.clone().applyMatrix4(this.matrix);
  }
  /** Moves the part; shadows, light and reflections follow. */
  place(m: T.Matrix4) {
    this.matrix.copy(m);
    for (const { o, e } of this.batches) {
      o.setMatrixAt(0, m);
      o.instanceMatrix.needsUpdate = true;
      e.center.copy(this.center);
    }
    this.notify(this);
  }
  /** Box at its current placement. */
  get box() {
    const { box: b } = this.piece;
    if (!b) return null;
    const q = new T.Box3(new T.Vector3().fromArray(b.min as number[]), new T.Vector3().fromArray(b.max as number[]));
    q.applyMatrix4(this.matrix);
    return { min: q.min.toArray() as number[], max: q.max.toArray() as number[] };
  }
}

const attribute = (g: T.BufferGeometry, n: string, v: number[] | Float32Array, k: number) =>
  g.setAttribute(n, new T.Float32BufferAttribute(v, k));

/** Zones of the world, in metres: what is out of view is not drawn. */
const ZX = 12,
  ZZ = 6.5;

/** Everything that gets drawn: the world of the level, sorted into zones, batches and lighter versions. */
export class Stage {
  readonly scene = new T.Scene();
  readonly draws: Draw[] = [];
  readonly movers = new Map<string, Mover>();
  readonly crowd: Crowd;
  private panes: T.Mesh | null = null;
  private transparents: T.Object3D[] = [];
  private dome: T.Mesh;
  /** Foliage: its depth is already known; not writing it again lets hidden pixels be culled ahead. */
  private cutouts: T.Material[];

  constructor(
    private compiler: MaterialCompiler,
    level: Level,
    world: World,
    /** Shared uniforms, scans and reflections included. */
    U: Uniforms,
    common: string,
    sky: Uniforms,
    onMove: (m: Mover) => void,
  ) {
    this.scene.matrixWorldAutoUpdate = false;
    const add = (o: T.Mesh, q: { m: T.Material; d: T.Material | null } & Partial<Draw>): Draw => {
      this.scene.add(o);
      const e: Draw = { o, nearest: 0, shadow: false, center: new T.Vector3(), ...q };
      this.draws.push(e);
      return e;
    };
    const fixed = (geos: Map<string, T.BufferGeometry>, far: boolean) => {
      for (const [k, g] of geos) {
        const { m, d, def } = compiler.get(k, { colors: true });
        for (const z of far ? [g] : splitByZone(g, 12, 9.75)) {
          const o = new T.Mesh(z, m);
          o.frustumCulled = far || z !== g;
          add(o, { m, d, far, shadow: !far && def.shadow !== false });
        }
      }
    };
    fixed(world.geos, false);
    this.crowd = this.repeat(world.instances ?? [], add);
    for (const p of world.movers ?? []) {
      const c = new T.Box3(),
        batches = [...p.geos].map(([k, g]) => {
          const { m, d } = compiler.get(k, { mover: true }),
            o = new T.InstancedMesh(g, m, 1);
          o.setMatrixAt(0, new T.Matrix4());
          o.frustumCulled = false;
          if (!g.boundingBox) g.computeBoundingBox();
          c.union(g.boundingBox!);
          return { o, e: add(o, { m, d, shadow: p.shadow !== false }) };
        });
      this.movers.set(p.name, new Mover(p, batches, c.getCenter(new T.Vector3()), onMove));
      for (const { e } of batches) c.getCenter(e.center);
    }
    if (world.decals?.items.length) this.stick(world.decals.items, add);
    if (world.panes?.length) this.panes = this.glaze(world.panes, U, common);
    if (level.water) this.addWater(level, U, common);
    for (const { o, m, d } of world.meshes?.({ uniforms: U, common }) ?? []) add(o, { m, d, far: true });
    if (world.far) fixed(world.far, true);
    const p = dust(U, common);
    this.scene.add(p);
    this.transparents.push(p);
    this.dome = new T.Mesh(
      new T.IcosahedronGeometry(50, 4),
      new T.ShaderMaterial({
        name: 'sky',
        glslVersion: T.GLSL3,
        vertexShader: SKY_VERT,
        fragmentShader: common + SKY_FRAG,
        uniforms: { ...U, ...sky },
        side: T.BackSide,
        depthWrite: false,
        depthFunc: T.LessEqualDepth,
      }),
    );
    this.dome.frustumCulled = false;
    this.dome.renderOrder = 6;
    this.scene.add(this.dome);
    this.cutouts = [...compiler.cache.values()].filter((p) => p.recipe.cutout).map((p) => p.m);
  }

  /** Repeated objects. Those with lighter versions go through the crowd; the others are sorted by zones. */
  private repeat(insts: Instances[], add: (o: T.Mesh, q: any) => Draw) {
    const { compiler } = this,
      shadows: Pose[] = [],
      leaves: Record<string, Pose[]> = {},
      mirror: Record<string, Pose[]> = {},
      merged = (gs: T.BufferGeometry[], m: T.Material, d: T.Material, role: 'shadow' | 'reflection') => {
        for (const g of gs)
          add(new T.Mesh(g, m), {
            m,
            d,
            nearest: 1e9,
            shadow: role === 'shadow',
            center: g.boundingSphere!.center.clone(),
            role,
          });
      };
    for (const it of insts) {
      if (!it.lod || !it.shadow || compiler.get(it.mat).def.reflection === false) continue;
      const { recipe } = compiler.get(it.mat),
        [a, b] = it.lod;
      if (recipe.cutout) (leaves[it.mat] ??= []).push({ geo: it.geo, it });
      else if (it.threshold) shadows.push({ geo: a, it });
      else shadows.push({ geo: a, it, min: 0.05 }, { geo: b, it, min: 0.014, max: 0.05 });
      const end = it.threshold ? 0.25 : 0.11;
      (mirror[it.mat] ??= []).push({ geo: a, it, min: end }, { geo: b, it, min: 0.05, max: end });
    }
    merged(merge(shadows, ZX, ZZ, false), compiler.shape, compiler.shape, 'shadow');
    for (const [k, l] of Object.entries(leaves)) {
      const { m, d } = compiler.get(k);
      merged(merge(l, ZX, ZZ, true, true), m, d, 'shadow');
    }
    for (const [k, l] of Object.entries(mirror)) {
      const o = !!compiler.get(k).recipe.props,
        { m, d } = compiler.get(k, { colors: !o });
      merged(merge(l, ZX / 2, ZZ, true, o), m, d, 'reflection');
    }
    const crowd = new Crowd(
      insts.filter((i) => i.lod),
      (k) => compiler.get(k, { instanced: true }).m,
      (k) => compiler.get(k, { instanced: true }).cells,
      (o, k) => {
        const { m, d } = compiler.get(k, { instanced: true });
        add(o, { m, d, nearest: 1e9 });
      },
    );
    for (const it of insts) {
      if (it.lod) continue;
      const cells = new Map<string, number[]>();
      for (let i = 0; i < it.m.length / 16; i++) {
        const k = Math.floor(it.m[i * 16 + 12] / ZX) + ',' + Math.floor(it.m[i * 16 + 14] / ZZ);
        let a = cells.get(k);
        if (!a) cells.set(k, (a = []));
        a.push(i);
      }
      const { m, d } = compiler.get(it.mat, { instanced: true });
      for (const ids of cells.values()) {
        const o = new T.InstancedMesh(it.geo, m, ids.length);
        o.instanceColor = new T.InstancedBufferAttribute(new Float32Array(ids.length * 3), 3);
        ids.forEach((id, j) => {
          for (let k = 0; k < 16; k++) o.instanceMatrix.array[j * 16 + k] = it.m[id * 16 + k];
          for (let k = 0; k < 3; k++) o.instanceColor!.array[j * 3 + k] = it.c[id * 3 + k];
        });
        o.computeBoundingSphere();
        add(o, { m, d, nearest: it.near ?? 0, shadow: it.shadow, center: o.boundingSphere!.center.clone() });
      }
    }
    return crowd;
  }

  /** Images laid on walls and panels, blended over their support according to their wear. */
  private stick(items: Decal[], add: (o: T.Mesh, q: any) => Draw) {
    const pos: number[] = [],
      nor: number[] = [],
      uv: number[] = [],
      col: number[] = [],
      p = new T.Vector3();
    for (const { position, rotation = [0, 0, 0], size, rect = [0, 0, 1, 1], on = 'plaster' } of items) {
      const e = new T.Euler(...rotation),
        n = new T.Vector3(0, 0, 1).applyEuler(e),
        k = { plaster: 0, tiles: 0.3, panel: 1 }[on];
      for (const [a, b] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 0],
        [1, 1],
        [0, 1],
      ]) {
        p.set((a - 0.5) * size[0], (b - 0.5) * size[1], 0).applyEuler(e);
        pos.push(p.x + position[0] + n.x * 0.003, p.y + position[1] + n.y * 0.003, p.z + position[2] + n.z * 0.003);
        nor.push(n.x, n.y, n.z);
        uv.push(rect[0] + a * rect[2], rect[1] + b * rect[3]);
        col.push(k, k, k);
      }
    }
    const g = new T.BufferGeometry();
    attribute(g, 'position', pos, 3);
    attribute(g, 'normal', nor, 3);
    attribute(g, 'uv', uv, 2);
    attribute(g, 'color', col, 3);
    const { m } = this.compiler.get(DECALS, { colors: true });
    Object.assign(m, {
      ...FADE,
      side: T.FrontSide,
      blendSrc: T.SrcAlphaFactor,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    });
    const o = new T.Mesh(g, m);
    o.frustumCulled = false;
    o.renderOrder = 5;
    add(o, { m, d: null });
  }

  /** Dirty panes: the grime catches the light. */
  private glaze(panes: NonNullable<World['panes']>, U: Uniforms, common: string) {
    const pos: number[] = [],
      nor: number[] = [],
      col: number[] = [];
    for (const p of panes)
      for (let i = 0; i < p.v.length; i += 3) {
        pos.push(p.v[i], p.v[i + 1], p.v[i + 2]);
        nor.push(...(p.n ?? [1, 0, 0]));
        col.push(p.k, p.k, p.k);
      }
    const g = new T.BufferGeometry();
    attribute(g, 'position', pos, 3);
    attribute(g, 'color', col, 3);
    attribute(g, 'normal', nor, 3);
    attribute(
      g,
      'uv',
      panes.flatMap((p) => p.uv),
      2,
    );
    return this.transparent(g, 'pane', common + GLASS, { ...U, uTint: { value: 1 } }, {}, 10);
  }

  /** A single water sheet, made of rectangles. */
  private addWater({ water, glsl }: Level, U: Uniforms, common: string) {
    const pos = water!.sheets.flatMap(([x0, z0, x1, z1]) =>
        [x0, z1, x1, z1, x1, z0, x0, z1, x1, z0, x0, z0].flatMap((v, i, a) => (i % 2 ? [] : [v, water!.y, a[i + 1]])),
      ),
      g = new T.BufferGeometry();
    attribute(g, 'position', pos, 3);
    attribute(
      g,
      'normal',
      pos.map((_, i) => (i % 3 === 1 ? 1 : 0)),
      3,
    );
    attribute(g, 'uv', new Float32Array((pos.length / 3) * 2), 2);
    this.transparent(g, 'water', common + waterSurface(glsl), U, { WATER_SHEET: 1 }, 11);
  }

  private transparent(
    g: T.BufferGeometry,
    name: string,
    fragmentShader: string,
    uniforms: Uniforms,
    defines: any,
    rank: number,
  ) {
    const o = new T.Mesh(
      g,
      new T.ShaderMaterial({ ...FADE, name, vertexShader: vertexShader(), fragmentShader, uniforms, defines }),
    );
    o.frustumCulled = false;
    o.renderOrder = rank;
    this.scene.add(o);
    this.transparents.push(o);
    return o;
  }

  /** Adds a part of the character. */
  addBody(o: T.Mesh, m: T.Material, d: T.Material, q: Partial<Draw>) {
    o.frustumCulled = false;
    this.scene.add(o);
    this.draws.push({ o, m, d, nearest: 0, shadow: false, center: new T.Vector3(), ...q });
  }

  /** Depth pass (true) or colour pass (false). */
  depth(b: boolean) {
    for (const d of this.draws) d.o.material = b ? (d.d ?? d.m) : d.m;
  }
  /** Chooses what gets drawn. transparents: 'panes' keeps only the panes, for reflections. */
  show(filter: (d: Draw) => boolean, transparents: boolean | 'panes', sky: boolean) {
    for (const d of this.draws) d.o.visible = filter(d);
    for (const t of this.transparents) t.visible = transparents === true;
    if (transparents === 'panes' && this.panes) this.panes.visible = true;
    this.dome.visible = sky;
  }
  /** Final image: the depth of the foliage comes from the first pass. */
  paint(r: T.WebGLRenderer, cam: T.Camera) {
    for (const m of this.cutouts) m.depthWrite = false;
    r.render(this.scene, cam);
    for (const m of this.cutouts) m.depthWrite = true;
  }
}
