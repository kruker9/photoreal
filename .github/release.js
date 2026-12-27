// Publishes the version of package.json if it has no tag yet: a tag, a GitHub release with its notes from the
// changelog, and its npm package, which a game can depend on. Run by the Check workflow, on main.
//   node .github/release.js --dry-run     says what it would do
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const run = (command, ...args) =>
    execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim(),
  { version } = JSON.parse(readFileSync('package.json', 'utf8')),
  tag = `v${version}`;

if (run('git', 'ls-remote', '--tags', 'origin', tag)) console.log(`${tag} is already published`);
else {
  const section = readFileSync('CHANGELOG.md', 'utf8')
    .split(/^## /m)
    .find((s) => s.startsWith(`[${version}]`));
  if (!section) throw new Error(`the changelog says nothing of ${version}`);
  const notes = section.slice(section.indexOf('\n')).trim(),
    commit = run('git', 'rev-parse', 'HEAD');
  console.log(`${tag} on ${commit.slice(0, 7)}\n\n${notes}`);
  if (!process.argv.includes('--dry-run')) {
    const [{ filename }] = JSON.parse(run('npm', 'pack', '--json'));
    run('gh', 'release', 'create', tag, filename, '--target', commit, '--title', version, '--notes', notes);
  }
}
