// Publishes every version of the changelog that has no tag yet: a tag on the commit that wrote it there, a GitHub
// release with its notes, and its npm package, which a game can depend on. Run by the Check workflow, on main.
//   node .github/release.js --dry-run     says what it would do
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dry = process.argv.includes('--dry-run'),
  run = (command, ...args) =>
    execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 }).trim(),
  tags = run('git', 'tag', '--list').split('\n'),
  versions = readFileSync('CHANGELOG.md', 'utf8')
    .split(/^## /m)
    .slice(1)
    .map((section) => ({
      version: section.match(/^\[(\d+\.\d+\.\d+)\]/)?.[1],
      notes: section.slice(section.indexOf('\n')).trim(),
    }))
    .filter(({ version }) => version && !tags.includes(`v${version}`))
    .reverse();

for (const { version, notes } of versions) {
  const commit = run('git', 'log', '--reverse', '--format=%H', `-S## [${version}]`, '--', 'CHANGELOG.md').split(
    '\n',
  )[0];
  console.log(`v${version} on ${commit.slice(0, 7)}, ${notes.split('\n').length} lines of notes`);
  if (dry) continue;
  const folder = mkdtempSync(join(tmpdir(), 'release-'));
  run('git', 'worktree', 'add', '--detach', join(folder, 'source'), commit);
  const [{ filename }] = JSON.parse(run('npm', 'pack', join(folder, 'source'), '--json', '--pack-destination', folder));
  const title = ['--title', version, '--notes', notes];
  run('gh', 'release', 'create', `v${version}`, join(folder, filename), '--target', commit, ...title);
}
