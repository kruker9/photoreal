import * as T from 'three';
import type { Level, Uniforms } from '../level';
import { n, wear } from '../render/glsl/hooks';
import { material } from '../render/glsl/material';
import { DEPTH, vertexShader } from '../render/glsl/vertex';
import { TOOLBOX } from './toolbox';
import { RECIPES } from './recipes';
import type { Material, Recipe } from './types';

/** Material ready to draw: m for the image, d for the depth pass and the shadows. */
export interface Paint {
  m: T.ShaderMaterial;
  d: T.ShaderMaterial;
  recipe: Recipe;
  def: Material;
}
/** colors: the mesh carries one tint per vertex. mover: moving part, its wear follows it. */
export type Variant = { colors?: boolean; mover?: boolean };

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

/** Builds the materials of a level on demand: a recipe, its settings, the hooks of the level. */
export class MaterialCompiler {
  readonly cache = new Map<string, Paint>();
  private library: { vs: string; wear: string };
  constructor(
    private level: Level,
    private common: string,
    /** Shared uniforms, surface scans included. */
    private base: Uniforms,
    private props: { A: T.Texture; B: T.Texture } | null,
    private scans: string[],
    /** Flags added everywhere (carved wall, colour measurement). */
    private globalFlags: Record<string, string | number> = {},
  ) {
    this.library = { vs: vertexShader(level.glsl?.wind), wear: wear(level.glsl ?? {}) };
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

  get(name: string, { colors = false, mover = false }: Variant = {}): Paint {
    const key = name + (colors ? '#' : '') + (mover ? '@' : ''),
      existing = this.cache.get(key);
    if (existing) return existing;
    const [def, recipe] = find(this.level, name),
      double = def.doubleSided ?? recipe.doubleSided ?? false,
      flags: Record<string, string | number> = { ...recipe.flags, ...def.flags, ...this.globalFlags };
    flags[`MAT_${def.recipe}`] = 1;
    if (double) flags.TWO_SIDED = 1;
    if (colors || mover || (recipe.props && !flags.CELLS)) flags.VCOLOR = 1;
    if (mover) flags.MOVER = 1;
    if (recipe.props) {
      flags.CLOTH = n(this.level.props?.cloth ?? 0);
      if (flags.CELLS) flags.LEAVES = n(this.level.props?.leaves ?? 0);
    }
    const uniforms: Uniforms = {
      ...this.base,
      ...def.uniforms,
      uRough: { value: def.roughness ?? 0.8 },
      uMetal: { value: def.metal ?? 0 },
      uLayer: { value: def.layer ? this.scans.indexOf(def.layer) : 0 },
      uTone: { value: def.tone ?? 1.75 },
    };
    if (recipe.props && this.props) {
      uniforms.uSetA = { value: this.props.A };
      uniforms.uSetB = { value: this.props.B };
    }
    const m = new T.ShaderMaterial({
      name: key,
      glslVersion: T.GLSL3,
      vertexShader: this.library.vs,
      fragmentShader:
        this.common + this.resolveScans(material(this.library.wear, recipe.surface, recipe.functions), def.scans),
      uniforms,
      defines: flags,
      side: double ? T.DoubleSide : T.FrontSide,
      depthFunc: T.LessEqualDepth,
    });
    const d = new T.ShaderMaterial({
      name: 'd-' + key,
      vertexShader: this.library.vs,
      fragmentShader: DEPTH,
      uniforms,
      defines: recipe.cutout ? { ...flags, ALPHA: 1 } : { ...flags },
      ...DEPTH_PASS,
    });
    const p = { m, d, recipe, def };
    this.cache.set(key, p);
    return p;
  }

  /** Material of the character, whose vertices follow the bones. */
  body(uniforms: Uniforms): { m: T.ShaderMaterial; d: T.ShaderMaterial } {
    const { surface, functions, flags } = RECIPES.body,
      common = {
        vertexShader: this.library.vs,
        uniforms: { ...this.base, uRough: { value: 0.8 }, uMetal: { value: 0 }, ...uniforms },
        side: T.DoubleSide,
      };
    return {
      m: new T.ShaderMaterial({
        ...common,
        name: 'body',
        glslVersion: T.GLSL3,
        // it has its own scans: the shared tools that read the level's are of no use here
        fragmentShader: this.common + material(this.library.wear, surface, functions).replace(SCAN, '0.'),
        defines: { ...flags, SKIN: 1, TWO_SIDED: 1 },
        depthFunc: T.LessEqualDepth,
      }),
      d: new T.ShaderMaterial({
        ...common,
        ...DEPTH_PASS,
        name: 'd-body',
        fragmentShader: DEPTH,
        defines: { SKIN: 1 },
      }),
    };
  }
}
