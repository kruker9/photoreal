/** Without comments; line ends stay, so that preprocessor lines keep their place. */
const bare = (code: string) => code.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
/** The same code in a third less text: the browser hands it over to the graphics driver many times. */
export const compact = (code: string) => bare(code).replace(/\s*\n\s*/g, '\n');
const MACRO = /^[ \t]*#define[ \t]+(\w+)/gm,
  DIRECTIVE = /^[ \t]*#(?:[^\n\\]|\\[^\n]|\\\n)*/gm;

/** What a piece of GLSL declares outside its functions. */
interface Declared {
  /** Functions, constants, variables, structures and macros. */
  names: Set<string>;
  /** Members of its structures. */
  members: Set<string>;
  /** Uniforms: name, then the whole declaration. */
  uniforms: Map<string, string>;
  /** Text of each function. */
  functions: Map<string, string>;
}
export function declared(code: string): Declared {
  const text = bare(code),
    d: Declared = { names: new Set(), members: new Set(), uniforms: new Map(), functions: new Map() };
  for (const [, name] of text.matchAll(MACRO)) d.names.add(name);
  const read = (s: string, block: string) => {
    const uniform = /^uniform\s+((?:highp|mediump|lowp)\s+)?(\w+)\s+([\s\S]+)$/.exec(s);
    if (uniform) {
      const [, precision = '', type, list] = uniform;
      for (const one of list.split(',')) {
        const name = /\w+/.exec(one)![0];
        d.uniforms.set(name, `uniform ${precision}${type} ${one.trim()};`);
      }
      return;
    }
    const struct = /^struct\s+(\w+)/.exec(s);
    if (struct) {
      d.names.add(struct[1]);
      for (const [, name] of block.matchAll(/(\w+)\s*(?:\[[^\]]*\])?\s*[;,]/g)) d.members.add(name);
      return;
    }
    const f = /^[\w\s]*?\b(\w+)\s*\(/.exec(s);
    if (f && !/=/.test(s.slice(0, f[0].length))) {
      d.names.add(f[1]);
      if (block) d.functions.set(f[1], (d.functions.get(f[1]) ?? '') + block);
      return;
    }
    // variables and constants: type a = …, b[3] = …;
    const v = /^(?:const\s+)?(?:(?:highp|mediump|lowp)\s+)?\w+\s+([\s\S]+)$/.exec(s);
    let depth = 0,
      one = '';
    for (const c of v ? v[1] + ',' : '')
      if (c === ',' && !depth) {
        d.names.add(/\w+/.exec(one)![0]);
        one = '';
      } else {
        if (/[([{]/.test(c)) depth++;
        if (/[)\]}]/.test(c)) depth--;
        one += c;
      }
  };
  let depth = 0,
    head = '',
    block = '',
    inside = false;
  for (const c of text.replace(DIRECTIVE, '')) {
    // braces that follow an "=" hold values, not a body
    if (c === '{' && !depth++) inside = !/=/.test(head);
    if (depth) block += c;
    else if (c === ';') {
      if (head.trim()) read(head.trim(), '');
      head = '';
    } else head += c;
    if (c === '}' && !--depth) {
      if (inside) {
        read(head.trim(), block);
        head = '';
      }
      block = '';
    }
  }
  return d;
}

/** One recipe with its settings, ready to share a program with others. */
export interface Case {
  /** Same key, same code. */
  key: string;
  code: string;
  /** Preprocessor flags that only this code reads. */
  flags: [string, string | number][];
}
const words = (names: Iterable<string>, flags = 'g') =>
  new RegExp(`(?<![.\\w])(?:${[...names].join('|') || '(?!)'})(?!\\w)`, flags);

/** Can this code live in a program next to others? Not if a member of a structure bears the name of a function. */
export const shareable = ({ code }: Case) => {
  const { names, members } = declared(code);
  return ![...members].some((m) => names.has(m));
};
/** Two recipes that declare the same uniform differently cannot share a program. */
export const agree = (a: Case, b: Case) => {
  const u = declared(a.code).uniforms;
  return [...declared(b.code).uniforms].every(([k, v]) => !u.has(k) || u.get(k) === v);
};
/**
 * Several recipes in one program: everything a recipe declares takes a number, and uCase chooses which one fills S.
 * Compiling is the longest part of a first load on Windows, and most of a program is the lighting they share.
 */
export function together(cases: Case[]): string {
  if (cases.length === 1) return cases[0].flags.map(([k, v]) => `#define ${k} ${v}\n`).join('') + cases[0].code;
  const uniforms = new Map<string, string>(),
    parts = cases.map(({ code, flags }, i) => {
      const d = declared(code);
      for (const [k, v] of d.uniforms) uniforms.set(k, v);
      return [
        ...flags.map(([k, v]) => `#define ${k} ${v}`),
        bare(code)
          .replace(/^\s*uniform\s[^;]+;/gm, '')
          .replace(words(d.names), (k) => `${k}C${i}`),
        ...flags.map(([k]) => `#undef ${k}`),
      ].join('\n');
    }),
    pick = cases.map(
      (_, i) => `${i ? 'else ' : ''}${i < cases.length - 1 ? `if (uCase == ${i}) ` : ''}s = surfaceC${i}();`,
    );
  return `${[...uniforms.values()].join('\n')}
${parts.join('\n')}
uniform int uCase;
S surface() {
  S s;
  ${pick.join('\n  ')}
  return s;
}
`;
}

/** Textures read by a piece of code, directly or through the functions of the shared library. */
export function reader(library: string) {
  const d = declared(library),
    samplers = [...d.uniforms].filter(([, v]) => /\w*sampler\w*/.test(v)).map(([k]) => k),
    known = new Map<string, Set<string>>();
  const scan = (code: string): Set<string> => {
    const out = new Set<string>();
    for (const k of samplers) if (words([k], '').test(code)) out.add(k);
    for (const [name] of code.matchAll(words(d.functions.keys()))) {
      let s = known.get(name);
      if (!s) {
        known.set(name, new Set()); // GLSL has no recursion: overloads only
        known.set(name, (s = scan(d.functions.get(name)!)));
      }
      for (const k of s) out.add(k);
    }
    return out;
  };
  return (code: string) => {
    const out = scan(bare(code));
    for (const [k, v] of declared(code).uniforms) if (/sampler/.test(v)) out.add(k);
    return out;
  };
}
