/** What the source files may import: the engine never reaches for a game, and what a server runs never reaches for the image. */

/** Folders shared by the player and the server. They hold no image, no sound and no browser. */
export const HEADLESS = ['core', 'world', 'physics', 'net'];
const LIBRARIES = ['three', 'three-mesh-bvh'],
  /** import … from 'x', export … from 'x', import 'x', import('x') */
  IMPORTS = /^(?:import|export)\b[^'"`;]*?\bfrom\s*['"]([^'"]+)|^import\s*['"]([^'"]+)|\bimport\(\s*['"]([^'"]+)/gm;

/** Folder of src a relative import lands in; null when it leaves src. */
function folder(file: string, target: string): string | null {
  const path = file.split('/').slice(0, -1);
  for (const step of target.split('/'))
    if (step === '..') {
      if (!path.length) return null;
      path.pop();
    } else if (step !== '.') path.push(step);
  return path.length > 1 ? path[0] : '';
}

/** Problems of one file of src, given by its path from src. */
export function problems(file: string, code: string): string[] {
  const found: string[] = [],
    headless = HEADLESS.includes(file.split('/')[0]);
  for (const [, from, alone, later] of code.matchAll(IMPORTS)) {
    const target = from ?? alone ?? later;
    if (target.startsWith('.')) {
      const into = folder(file, target);
      if (into === null) found.push(`imports ${target}, outside the engine`);
      else if (headless && !HEADLESS.includes(into)) found.push(`imports ${target}, which a server cannot run`);
    } else if (!LIBRARIES.includes(target.split('/')[0])) found.push(`imports ${target}, which is not a dependency`);
    else if (headless) found.push(`imports ${target}, which a server cannot run`);
  }
  const browser = headless && code.match(/\b(?:window|document|navigator|WebGL\w+|HTML\w*Element|AudioContext)\b/);
  if (browser) found.push(`uses ${browser[0]}, which a server does not have`);
  if (/after\s?dusk/i.test(code)) found.push('names a game');
  return found;
}
