import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { problems } from './boundaries';

const src = new URL('../src/', import.meta.url);

test('the engine knows no game, and what a server runs knows no image', () => {
  const files = readdirSync(src, { recursive: true, encoding: 'utf8' })
    .map((f) => f.replaceAll('\\', '/'))
    .filter((f) => f.endsWith('.ts'));
  expect(files.length).toBeGreaterThan(40);
  expect(files.flatMap((f) => problems(f, readFileSync(new URL(f, src), 'utf8')).map((p) => `${f} ${p}`))).toEqual([]);
});

test('a wrong import is seen', () => {
  expect(problems('render/a.ts', "import * as T from 'three';\nimport { rng } from '../core/random';")).toEqual([]);
  expect(problems('net/a.ts', "import { rng } from '../core/random';")).toEqual([]);
  expect(problems('net/a.ts', "import * as T from 'three';")).toHaveLength(1);
  expect(problems('physics/a.ts', "import type { Stage } from '../render/stage';")).toHaveLength(1);
  expect(problems('core/a.ts', 'export const width = window.innerWidth;')).toHaveLength(1);
  expect(problems('engine.ts', "import rules from '../../game/rules';")).toHaveLength(1);
  expect(problems('engine.ts', "import _ from 'lodash';")).toHaveLength(1);
  expect(problems('level.ts', '// the lake of AfterDusk')).toHaveLength(1);
});
