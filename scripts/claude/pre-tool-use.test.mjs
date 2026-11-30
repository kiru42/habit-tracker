// Tests du hook PreToolUse — `node --test scripts/claude/pre-tool-use.test.mjs`.
// Le hook est exécuté comme Claude Code l'exécute : JSON sur stdin, décision sur stdout.
// Les cas git utilisent des dépôts temporaires, jamais le dépôt réel.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOOK = join(dirname(fileURLToPath(import.meta.url)), 'pre-tool-use.mjs');
const MIGRATIONS = join('apps', 'api', 'src', 'db', 'migrations');

let root;
const repos = {};

function git(cwd, ...args) {
  execFileSync(
    'git',
    ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...args],
    { cwd, stdio: 'ignore' },
  );
}

function makeRepo(name, branch) {
  const dir = join(root, name);
  mkdirSync(join(dir, MIGRATIONS), { recursive: true });
  git(dir, 'init', '-q', '-b', 'main');
  writeFileSync(join(dir, MIGRATIONS, '0000_init.sql'), 'select 1;\n');
  writeFileSync(join(dir, 'README.md'), 'x\n');
  git(dir, 'add', '-A');
  git(dir, 'commit', '-q', '-m', 'init');
  if (branch !== 'main') git(dir, 'checkout', '-q', '-b', branch);
  return dir;
}

function runHook(input) {
  const res = spawnSync(process.execPath, [HOOK], {
    input: JSON.stringify({ hook_event_name: 'PreToolUse', ...input }),
    encoding: 'utf8',
  });
  assert.equal(res.status, 0, `exit ${res.status}: ${res.stderr}`);
  const out = res.stdout.trim();
  if (!out) return null;
  return JSON.parse(out).hookSpecificOutput.permissionDecision;
}

const bash = (cwd, command) => runHook({ cwd, tool_name: 'Bash', tool_input: { command } });

before(() => {
  root = mkdtempSync(join(tmpdir(), 'ztp-hook-'));
  repos.main = makeRepo('on-main', 'main');
  repos.feature = makeRepo('on-feature', 'feature/s01-x');
  repos.chore = makeRepo('on-chore', 'chore/x');
  repos.protected = makeRepo('protected', 'chore/p');
  writeFileSync(
    join(repos.protected, 'AGENTS.local.md'),
    '```\nProtected paths:   ["packages/api-client/openapi.json", "packages/api-client/src/schema.d.ts"]\n```\n',
  );
  repos.unprotected = makeRepo('unprotected', 'chore/u');
  writeFileSync(join(repos.unprotected, 'AGENTS.local.md'), 'Protected paths:   []\n');
});

const edit = (repo, rel) =>
  runHook({
    cwd: repo,
    tool_name: 'Edit',
    tool_input: { file_path: join(repo, rel), old_string: 'a', new_string: 'b' },
  });

after(() => rmSync(root, { recursive: true, force: true }));

test('Edit d’une migration suivie → deny', () => {
  const file = join(repos.feature, MIGRATIONS, '0000_init.sql');
  const d = runHook({
    cwd: repos.feature,
    tool_name: 'Edit',
    tool_input: { file_path: file, old_string: 'select 1;', new_string: 'select 2;' },
  });
  assert.equal(d, 'deny');
});

test('Write d’une nouvelle migration non suivie → rien', () => {
  const file = join(repos.feature, MIGRATIONS, '0001_new.sql');
  const d = runHook({
    cwd: repos.feature,
    tool_name: 'Write',
    tool_input: { file_path: file, content: 'select 3;' },
  });
  assert.equal(d, null);
});

test('Edit d’un fichier hors migrations → rien', () => {
  const file = join(repos.feature, 'README.md');
  const d = runHook({
    cwd: repos.feature,
    tool_name: 'Edit',
    tool_input: { file_path: file, old_string: 'x', new_string: 'y' },
  });
  assert.equal(d, null);
});

test('git push origin main depuis une branche feature → deny', () => {
  assert.equal(bash(repos.feature, 'git push origin main'), 'deny');
});

test('git push origin HEAD:main → deny', () => {
  assert.equal(bash(repos.feature, 'git push origin HEAD:main'), 'deny');
});

test('git push sans refspec sur main → deny', () => {
  assert.equal(bash(repos.main, 'git push'), 'deny');
});

test('git push -u origin chore/x sur chore/x → rien', () => {
  assert.equal(bash(repos.chore, 'git push -u origin chore/x'), null);
});

test('pnpm test && git push origin main → deny', () => {
  assert.equal(bash(repos.feature, 'pnpm test && git push origin main'), 'deny');
});

test('git commit -m x sur main → ask', () => {
  assert.equal(bash(repos.main, 'git commit -m x'), 'ask');
});

test('git commit -m x sur une branche feature → rien', () => {
  assert.equal(bash(repos.feature, 'git commit -m x'), null);
});

test('cd <dépôt sur main> && git commit -m x depuis un cwd feature → ask', () => {
  assert.equal(bash(repos.feature, `cd "${repos.main}" && git commit -m x`), 'ask');
});

test('git log main / git checkout main → rien', () => {
  assert.equal(bash(repos.feature, 'git log main'), null);
  assert.equal(bash(repos.feature, 'git checkout main'), null);
});

test('git push --all / git push --mirror origin depuis une branche feature → deny', () => {
  assert.equal(bash(repos.feature, 'git push --all'), 'deny');
  assert.equal(bash(repos.feature, 'git push --all origin'), 'deny');
  assert.equal(bash(repos.feature, 'git push --mirror'), 'deny');
  assert.equal(bash(repos.feature, 'git push --mirror origin'), 'deny');
});

test('cat / grep / sed -n d’un .env.local → deny', () => {
  assert.equal(bash(repos.feature, 'cat apps/api/.env.local'), 'deny');
  assert.equal(bash(repos.feature, 'grep DATABASE_URL apps/api/.env.local'), 'deny');
  assert.equal(bash(repos.feature, "sed -n '1,5p' .env"), 'deny');
  assert.equal(bash(repos.feature, 'pnpm test && head apps/*/.env*'), 'deny');
});

test('.env.example lisible ; sed -i et cp vers .env.local permis', () => {
  assert.equal(bash(repos.feature, 'cat apps/api/.env.example'), null);
  assert.equal(bash(repos.feature, "sed -i '' 's/^PORT=.*/PORT=3004/' apps/api/.env.local"), null);
  assert.equal(bash(repos.feature, 'cp apps/api/.env.example apps/api/.env.local'), null);
});

test('Edit d’un chemin de Protected paths → deny', () => {
  assert.equal(edit(repos.protected, 'packages/api-client/src/schema.d.ts'), 'deny');
});

test('Edit hors Protected paths → rien', () => {
  assert.equal(edit(repos.protected, 'packages/api-client/src/index.ts'), null);
});

test('Protected paths: [] → rien', () => {
  assert.equal(edit(repos.unprotected, 'packages/api-client/src/schema.d.ts'), null);
});
