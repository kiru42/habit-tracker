// Tests du contrôle pre-commit des migrations — `node --test scripts/git/check-staged-migrations.test.mjs`.
// Le script tourne comme le hook le lance : dans le dépôt, sur son index. Dépôts temporaires
// uniquement, jamais le dépôt réel.
import { test, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'check-staged-migrations.mjs');
const MIGRATIONS = join('apps', 'api', 'src', 'db', 'migrations');
const JOURNAL = join(MIGRATIONS, 'meta', '_journal.json');

const root = mkdtempSync(join(tmpdir(), 'check-migrations-'));
let repo;
let n = 0;

function git(...args) {
  execFileSync(
    'git',
    ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...args],
    { cwd: repo, stdio: 'ignore' },
  );
}

function write(path, content) {
  mkdirSync(dirname(join(repo, path)), { recursive: true });
  writeFileSync(join(repo, path), content);
}

function check() {
  return spawnSync(process.execPath, [SCRIPT], { cwd: repo, encoding: 'utf8' });
}

beforeEach(() => {
  repo = join(root, `repo-${n++}`);
  mkdirSync(repo);
  git('init', '-q', '-b', 'main');
  write(join(MIGRATIONS, '0000_init.sql'), 'create table habits (id int);\n');
  write(JOURNAL, '{"entries":[{"idx":0,"tag":"0000_init"}]}\n');
  write('README.md', 'x\n');
  git('add', '-A');
  git('commit', '-q', '-m', 'init');
});

after(() => rmSync(root, { recursive: true, force: true }));

test('migration commitée modifiée dans l’index → refusé', () => {
  write(join(MIGRATIONS, '0000_init.sql'), 'create table habits (id bigint);\n');
  git('add', '-A');
  const res = check();
  assert.equal(res.status, 1);
  assert.match(res.stderr, /0000_init\.sql/);
});

test('migration commitée supprimée → refusé', () => {
  git('rm', '-q', join(MIGRATIONS, '0000_init.sql'));
  assert.equal(check().status, 1);
});

test('migration commitée renommée → refusé', () => {
  git('mv', join(MIGRATIONS, '0000_init.sql'), join(MIGRATIONS, '0000_renamed.sql'));
  assert.equal(check().status, 1);
});

test('nouvelle migration + _journal.json modifié → accepté', () => {
  write(join(MIGRATIONS, '0001_goals.sql'), 'create table goals (id int);\n');
  const journal = readFileSync(join(repo, JOURNAL), 'utf8');
  write(JOURNAL, journal.replace(']}', ',{"idx":1,"tag":"0001_goals"}]}'));
  git('add', '-A');
  const res = check();
  assert.equal(res.status, 0, res.stderr);
});

test('fichier hors migrations modifié → accepté', () => {
  write('README.md', 'y\n');
  git('add', '-A');
  assert.equal(check().status, 0);
});
