#!/usr/bin/env node
// Hook Claude Code PostToolUse (Edit|Write|MultiEdit) — zéro dépendance.
// Formate le fichier modifié avec Prettier, seulement si une config Prettier existe entre son
// dossier et la racine du dépôt (aujourd'hui apps/api/ et apps/web/, même .prettierrc ; le
// reste du dépôt n'est pas reformaté aux réglages par défaut). Prettier est résolu depuis le
// dossier du fichier (node_modules/.bin).
// Ne bloque jamais : toute erreur → exit 0, rien sur stdout.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';

const CONFIG_FILE = /^(\.prettierrc(\..+)?|prettier\.config\.(js|cjs|mjs|ts|cts|mts))$/;

function isFile(p) {
  try {
    return statSync(p).isFile();
  } catch {
    return false;
  }
}

function hasPrettierConfig(dir) {
  let names;
  try {
    names = readdirSync(dir);
  } catch {
    return false;
  }
  if (names.some((n) => CONFIG_FILE.test(n))) return true;
  if (!names.includes('package.json')) return false;
  try {
    return 'prettier' in JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  } catch {
    return false;
  }
}

function repoRoot(dir) {
  try {
    return execFileSync('git', ['-C', dir, 'rev-parse', '--show-toplevel'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

// Remonte de `start` à `root` inclus ; renvoie le premier dossier qui satisfait `pred`.
function findUp(start, root, pred) {
  let d = start;
  for (;;) {
    if (pred(d)) return d;
    if (d === root) return null;
    const up = dirname(d);
    if (up === d) return null;
    d = up;
  }
}

async function readStdin() {
  let data = '';
  for await (const chunk of process.stdin) data += chunk;
  return data;
}

async function main() {
  const input = JSON.parse(await readStdin());
  const raw = input.tool_input?.file_path;
  if (typeof raw !== 'string' || raw === '') return;
  const cwd = typeof input.cwd === 'string' && input.cwd ? input.cwd : process.cwd();
  const file = isAbsolute(raw) ? raw : resolve(cwd, raw);
  if (!isFile(file)) return;
  const dir = dirname(file);
  const root = repoRoot(dir);
  if (!root) return;
  // Chemins réels : git renvoie la racine résolue (macOS : /var → /private/var).
  const realDir = realpathSync(dir);
  const realRoot = realpathSync(root);
  if (!findUp(realDir, realRoot, hasPrettierConfig)) return;
  const binDir = findUp(realDir, realRoot, (d) => existsSync(join(d, 'node_modules', '.bin', 'prettier')));
  if (!binDir) return;
  execFileSync(join(binDir, 'node_modules', '.bin', 'prettier'), ['--write', '--ignore-unknown', file], {
    cwd: realDir,
    stdio: 'ignore',
    timeout: 20000,
  });
}

try {
  await main();
} catch {
  // Jamais bloquant.
}
process.exit(0);
