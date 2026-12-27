import type { Uniforms } from '../../level';
import type { Bind } from './link';

/** Floats of each type of GLSL, and what they line up on in a storage block (std430). */
const TYPES: Record<string, [size: number, align: number]> = {
  float: [1, 1],
  int: [1, 1],
  uint: [1, 1],
  vec2: [2, 2],
  vec3: [3, 4],
  vec4: [4, 4],
  ivec2: [2, 2],
  ivec3: [3, 4],
  mat4: [16, 4],
};
interface Field {
  name: string;
  type: string;
  at: number;
  /** Elements of an array, and the floats from one to the next. */
  count: number;
  stride: number;
}

/**
 * WebGL gives its uniforms to a shader one by one; the native program wants them side by side in one buffer. Takes the
 * declarations out of a text written for WebGL, and knows how to fill the buffer from the same uniforms.
 */
export class Block {
  readonly fields: Field[] = [];
  /** The text, without its uniforms. */
  readonly code: string;
  readonly textures: string[] = [];
  private length = 0;
  readonly floats: Float32Array;
  private words: Int32Array;
  constructor(source: string) {
    this.code = source.replace(
      /^[ \t]*uniform\s+(?:(?:highp|mediump|lowp)\s+)?(\w+)\s+([^;]+);/gm,
      (_, type: string, names: string) => {
        for (const n of names.split(',')) {
          const [, name, count] = n.trim().match(/^(\w+)(?:\[(\d+)\])?$/)!;
          if (type === 'sampler2D') this.textures.push(name);
          else this.add(type, name, count ? +count : 0);
        }
        return '';
      },
    );
    this.length = Math.ceil(this.length / 4) * 4;
    this.floats = new Float32Array(this.length);
    this.words = new Int32Array(this.floats.buffer);
  }
  private add(type: string, name: string, count: number) {
    const known = TYPES[type];
    if (!known) throw new Error(`the rays cannot read ${name}: ${type}`);
    const [size, align] = known,
      stride = Math.ceil(size / align) * align,
      at = Math.ceil(this.length / align) * align;
    this.fields.push({ name, type, at, count, stride });
    this.length = at + (count ? count * stride : size);
  }
  /** Declaration of the block, bound to `binding`. */
  declare(binding: number) {
    const lines = this.fields.map(({ name, type, count }) => `  ${type} ${name}${count ? `[${count}]` : ''};`);
    return `layout(std430, set = 0, binding = ${binding}) readonly buffer Globals {\n${lines.join('\n')}\n};\n`;
  }
  /** Copies the current values. */
  fill(from: Uniforms) {
    const { floats, words } = this;
    for (const { name, type, at, count, stride } of this.fields) {
      const value = from[name]?.value;
      if (value === undefined) throw new Error(`no value for ${name}`);
      const whole = type[0] === 'i' || type[0] === 'u',
        put = (v: any, o: number) => {
          if (typeof v === 'number') (whole ? words : floats)[o] = v;
          else if (v.isMatrix4) floats.set(v.elements, o);
          else v.toArray(whole ? words : floats, o);
        };
      if (count) for (let i = 0; i < count; i++) put(value[i], at + i * stride);
      else put(value, at);
    }
    return floats;
  }
}

/** Texture bound to a program of the native side: its image, and how it repeats. */
export const textureLines = (names: string[], repeats: (name: string) => boolean, from: number) =>
  names
    .map(
      (n, i) =>
        `layout(set = 0, binding = ${from + i}) uniform texture2D ${n}_;\n#define ${n} sampler2D(${n}_, ${repeats(n) ? 'sRepeat' : 'sClamp'})`,
    )
    .join('\n') + '\n';

/** A resource of a program: its line in GLSL, `#` standing for the binding. */
export type Resource = Bind & { line: string };
export const buffer = (name: string, type: string, write = false): Resource => ({
  name,
  kind: write ? 'write' : 'read',
  line: `layout(std430, set = 0, binding = #) ${write ? '' : 'readonly '}buffer ${name}Buffer { ${type} ${name}[]; };`,
});
