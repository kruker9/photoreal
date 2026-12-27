import * as T from 'three';
import type { Level, Uniforms } from '../level';
import { n, wear } from '../render/glsl/hooks';
import { HEAD, LIGHTING, recipeCode } from '../render/glsl/material';
import { DEPTH, FRAGMENT_HEAD, VERTEX_HEAD, vertexShader } from '../render/glsl/vertex';
import { agree, compact, reader, shareable, together, type Case } from './cases';
import { TOOLBOX } from './toolbox';
import { RECIPES } from './recipes';
import type { Material, Recipe } from './types';
import { weathering } from './weather';

/** Material ready to draw: m for the image, d for the depth pass and the shadows. */
export interface Paint {
  m: T.ShaderMaterial;
  d: T.ShaderMaterial;
  recipe: Recipe;
  def: Material;
  /** Drawn from the cells of a leaf atlas. */
  cells: boolean;
}
/**
 * colors: the mesh carries one tint per vertex. instanced: for copies (see render/batching.ts). mover: moving part, a
 * T.InstancedMesh, its wear follows it.
 */
export type Variant = { colors?: boolean; instanced?: boolean; mover?: boolean };
type Flags = Record<string, string | number>;

/** Depth pass: very slightly behind, so that the colour pass lands exactly on it. */
const DEPTH_PASS = {
  side: T.DoubleSide,
  colorWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: 0.5,
  polygonOffsetUnits: 2,
} as const;
const SCAN = /\bS_([a-z0-9_]+)\b/g;
/** Name of the material shared by the decals of the level. */
export const DECALS = '(decals)';
const find = (level: Level, name: string): [Material, Recipe] => {
  const def: Material | undefined =
    name === DECALS
      ? { recipe: 'decal', uniforms: { uTex: { value: level.world.decals?.texture } } }
      : level.materials[name];
  if (!def) throw new Error(`unknown material: ${name}`);
  const recipe = level.recipes?.[def.recipe] ?? RECIPES[def.recipe];
  if (!recipe) throw new Error(`unknown recipe: ${def.recipe} (material ${name})`);
  return [def, recipe];
};

/** Scans this level needs, in the order of their layers on the GPU. */
export function usedScans(level: Level): string[] {
  const names = new Set(level.scans ?? []),
    read = (s: string, r: Record<string, string> = {}) => {
      for (const [, k] of s.matchAll(SCAN)) names.add(r[k] ?? k);
    };
  read(TOOLBOX);
  read(Object.values(level.glsl ?? {}).join('\n'));
  for (const k of [...Object.keys(level.materials), ...(level.world.decals ? [DECALS] : [])]) {
    const [def, { surface, functions = '' }] = find(level, k);
    read(functions + surface, def.scans);
    if (def.layer) names.add(def.layer);
  }
  return [...names];
}

/**
 * Recipes in one program, at most. More of them means fewer programs, but each takes longer, and they compile side by
 * side.
 */
const TOGETHER = 6;
/** Only the recipes that lay a film of water follow rays to the windows: the others leave that code out. */
const DRY = '\n#undef WINDOWS\n';
interface Program {
  fragmentShader: string;
  defines: Flags;
  /** Number of each recipe, by its key. */
  cases: Map<string, number>;
  /** Every texture it declares, those of the other recipes included. */
  samplers: Set<string>;
}

/** Builds the materials of a level on demand: a recipe, its settings, the hooks of the level. */
export class MaterialCompiler {
  readonly cache = new Map<string, Paint>();
  private vertex: string;
  private wear: string;
  /** Text shared by every material: a flag it tests separates the programs. */
  private shared: string;
  private samplers: (code: string) => Set<string>;
  private programs = new Map<string, Program>();
  constructor(
    private level: Level,
    private common: string,
    /** Shared uniforms, surface scans included. */
    private base: Uniforms,
    private props: { A: T.Texture; B: T.Texture } | null,
    private scans: string[],
    /** Flags added everywhere (carved wall, colour measurement). */
    private globalFlags: Flags = {},
    /** Textures one program can read. */
    private units = 16,
    /** Can one call draw several pieces? */
    private multiDraw = true,
  ) {
    this.vertex = compact(VERTEX_HEAD + vertexShader(level.glsl?.wind));
    this.wear = wear(level.glsl ?? {});
    this.shared = common + HEAD + LIGHTING + this.vertex;
    this.samplers = reader(common + HEAD);
    this.plan();
  }

  /** Depth only, for solid shapes without a material. */
  readonly shape = new T.ShaderMaterial({
    name: 'shape',
    vertexShader: 'invariant gl_Position;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: 'void main(){gl_FragColor=vec4(1.);}',
    ...DEPTH_PASS,
  });

  /** Replaces S_<name> with the number of its layer. */
  resolveScans = (s: string, r: Record<string, string> = {}) =>
    s.replace(SCAN, (_, k: string) => {
      const i = this.scans.indexOf(r[k] ?? k);
      if (i < 0) throw new Error(`missing scan: ${k}`);
      return i + '.';
    });

  /** A material read from the level: its flags, those that separate the programs, and its own code. */
  private describe(name: string, { instanced, mover }: Variant) {
    const [def, recipe] = find(this.level, name),
      flags: Flags = { ...recipe.flags, ...def.flags, [`MAT_${def.recipe}`]: 1 };
    if (recipe.props) {
      flags.CLOTH = n(this.level.props?.cloth ?? 0);
      if (flags.CELLS) flags.LEAVES = n(this.level.props?.leaves ?? 0);
    }
    if (def.doubleSided ?? recipe.doubleSided) flags.TWO_SIDED = 1;
    const defines: Flags = { ...this.globalFlags },
      own: Case['flags'] = [];
    if (mover) defines.MOVER = defines.USE_INSTANCING = 1;
    if (instanced) defines.COPIES = 1;
    if (instanced && !this.multiDraw) defines.DRAW_LOOP = 1;
    for (const [k, v] of Object.entries(flags).sort(([a], [b]) => (a < b ? -1 : 1)))
      if (new RegExp(`\\b${k}\\b`).test(this.shared)) defines[k] = v;
      else own.push([k, v]);
    const [functions, close] = def.weather ? weathering(def.weather) : ['', ''],
      code = this.resolveScans(
        recipeCode(this.wear, recipe.surface + close, (recipe.functions ?? '') + functions),
        def.scans,
      ),
      // only what the code reads makes a difference
      read = own.filter(([k]) => new RegExp(`\\b${k}\\b`).test(code)),
      one: Case = { key: JSON.stringify(read) + code, code, flags: read };
    return { def, recipe, flags, defines, one };
  }

  /** Materials the world draws, in the variants it needs. */
  private wanted(): [string, Variant][] {
    const { world } = this.level,
      fixed = [...world.geos.keys(), ...(world.far?.keys() ?? [])],
      moving = (world.movers ?? []).flatMap((m) => [...m.geos.keys()]);
    return [
      ...fixed.map((k): [string, Variant] => [k, { colors: true }]),
      ...(world.instances ?? []).flatMap(({ mat, lod, shadow }): [string, Variant][] => [
        [mat, { instanced: true }],
        ...(lod && shadow ? [[mat, {}] as [string, Variant]] : []), // merged for shadows and reflections
      ]),
      ...moving.map((k): [string, Variant] => [k, { mover: true }]),
    ];
  }
  /** Every program the materials will need, to compile while the scene is being built. */
  *programsAhead(): Generator<T.Material> {
    for (const [name, variant] of this.wanted()) yield this.get(name, variant).m;
    yield this.body({}).m;
  }
  /** Those of the depth pass and of the shadows: short, and the light waits for them. */
  *depthsAhead(): Generator<T.Material> {
    for (const [name, variant] of this.wanted()) yield this.get(name, variant).d;
    yield this.body({}).d;
  }

  /** Shares the materials of the level among as few programs as possible, before any is compiled. */
  private plan() {
    const groups = new Map<string, { defines: Flags; cases: Map<string, Case> }>();
    for (const [name, variant] of this.wanted()) {
      const { defines, one } = this.describe(name, variant);
      if (!shareable(one)) continue;
      // a program that discards pixels gives up the early depth test: the others stay out of it
      const k = JSON.stringify([defines, /\bdiscard\b/.test(one.code)]),
        g = groups.get(k);
      if (g) g.cases.set(one.key, one);
      else groups.set(k, { defines, cases: new Map([[one.key, one]]) });
    }
    const core = this.samplers(HEAD + LIGHTING);
    for (const { defines, cases } of groups.values()) {
      const parts = Array.from({ length: Math.ceil(cases.size / TOGETHER) }, () => ({
        cases: [] as Case[],
        weight: 0,
        samplers: new Set(core),
      }));
      // the longest first, each in the lightest program that can still take its textures
      for (const c of [...cases.values()].sort((a, b) => b.code.length - a.code.length)) {
        const read = this.samplers(c.code),
          fits = (p: (typeof parts)[number]) =>
            !p.cases.length ||
            (p.cases.length < TOGETHER &&
              new Set([...p.samplers, ...read]).size <= this.units &&
              p.cases.every((o) => agree(o, c)));
        let to = parts.filter(fits).sort((a, b) => a.weight - b.weight)[0];
        if (!to) parts.push((to = { cases: [], weight: 0, samplers: new Set(core) }));
        to.cases.push(c);
        to.weight += c.code.length;
        for (const s of read) to.samplers.add(s);
      }
      for (const p of parts) this.program(defines, p.cases);
    }
  }
  private program(defines: Flags, cases: Case[]): Program {
    const p = {
      defines,
      fragmentShader: compact(
        FRAGMENT_HEAD +
          this.common +
          HEAD +
          together(cases) +
          (cases.some((c) => /\.film\b/.test(c.code)) ? '' : DRY) +
          LIGHTING,
      ),
      cases: new Map(cases.map((c, i) => [c.key, i])),
      samplers: new Set(cases.flatMap((c) => [...this.samplers(c.code)])),
    };
    for (const c of cases) this.programs.set(JSON.stringify(defines) + c.key, p);
    return p;
  }

  get(name: string, { colors = false, instanced = false, mover = false }: Variant = {}): Paint {
    const key = name + (colors ? '#' : '') + (instanced ? '*' : '') + (mover ? '@' : ''),
      existing = this.cache.get(key);
    if (existing) return existing;
    const { def, recipe, flags, defines, one } = this.describe(name, { instanced, mover }),
      program = this.programs.get(JSON.stringify(defines) + one.key) ?? this.program(defines, [one]),
      cells = 'CELLS' in flags,
      set = (k: string) => (k in flags ? 1 : 0);
    const uniforms: Uniforms = {
      // a texture left without a value would share a unit with one of another kind, and nothing would be drawn
      ...Object.fromEntries([...program.samplers].map((k) => [k, { value: null }])),
      ...this.base,
      ...def.uniforms,
      uRough: { value: def.roughness ?? 0.8 },
      uMetal: { value: def.metal ?? 0 },
      uLayer: { value: def.layer ? this.scans.indexOf(def.layer) : 0 },
      uTone: { value: def.tone ?? 1.75 },
      uCase: { value: program.cases.get(one.key) },
      uKind: { value: new T.Vector3(set('TWO_SIDED'), set('BULB'), set('TRANSMISSION_ONLY')) },
      uBend: { value: new T.Vector2(set('SWAY_STEM'), set('SWAY')) },
      uTint: { value: colors || mover || def.tinted || (recipe.props && !cells) ? 1 : 0 },
    };
    if (recipe.props && this.props) {
      uniforms.uSetA = { value: this.props.A };
      uniforms.uSetB = { value: this.props.B };
    }
    const m = new T.RawShaderMaterial({
      name: key,
      glslVersion: T.GLSL3,
      vertexShader: this.vertex,
      fragmentShader: program.fragmentShader,
      uniforms,
      defines: program.defines,
      side: flags.TWO_SIDED ? T.DoubleSide : T.FrontSide,
      depthFunc: T.LessEqualDepth,
    });
    const holes: Flags = recipe.cutout ? { ALPHA: 1 } : {};
    if (recipe.cutout && cells) Object.assign(holes, { CELLS: 1, LEAVES: flags.LEAVES });
    const p = { m, d: this.depth(key, uniforms, { ...defines, ...holes }), recipe, def, cells };
    this.cache.set(key, p);
    return p;
  }
  /** Depth pass and shadows: nearly every material shares the same program. */
  private depth(key: string, uniforms: Uniforms, flags: Flags) {
    const used = VERTEX_HEAD + this.vertex + DEPTH;
    return new T.RawShaderMaterial({
      name: 'd-' + key,
      glslVersion: T.GLSL3,
      vertexShader: this.vertex,
      fragmentShader: compact(FRAGMENT_HEAD + DEPTH),
      uniforms,
      defines: Object.fromEntries(Object.entries(flags).filter(([k]) => used.includes(k))),
      ...DEPTH_PASS,
    });
  }

  /** Material of the character, whose vertices follow the bones. */
  body(uniforms: Uniforms): { m: T.ShaderMaterial; d: T.ShaderMaterial } {
    const { surface, functions, flags } = RECIPES.body,
      all = { ...this.base, uRough: { value: 0.8 }, uMetal: { value: 0 }, ...uniforms },
      defines = { ...flags, SKIN: 1 };
    return {
      m: new T.RawShaderMaterial({
        name: 'body',
        glslVersion: T.GLSL3,
        vertexShader: this.vertex,
        // it has its own scans: the shared tools that read the level's are of no use here
        fragmentShader: compact(
          FRAGMENT_HEAD +
            this.common +
            HEAD +
            recipeCode(this.wear, surface, functions).replace(SCAN, '0.') +
            DRY +
            LIGHTING,
        ),
        uniforms: { ...all, uKind: { value: new T.Vector3(1, 0, 0) } },
        defines,
        side: T.DoubleSide,
        depthFunc: T.LessEqualDepth,
      }),
      d: this.depth('body', all, defines),
    };
  }
}
