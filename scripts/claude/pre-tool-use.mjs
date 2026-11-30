#!/usr/bin/env node
// Hook Claude Code PreToolUse — zéro dépendance.
// - Edit/Write/MultiEdit d'une migration déjà suivie par git → deny.
// - Bash `git push` vers main (refspec, ou sans refspec depuis main) → deny.
// - Bash `git commit` sur main → ask.
// - Bash qui affiche un fichier .env (cat, grep, head…) → deny ; .env.example reste lisible.
// Rien à dire → aucune sortie, exit 0.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { basename, dirname, isAbsolute, resolve, sep } from 'node:path';

const MIGRATIONS_DIR = ['apps', 'api', 'src', 'db', 'migrations'].join('/');
const PROTECTED = 'main';

function decide(decision, reason) {
  return {
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: decision,
      permissionDecisionReason: reason,
    },
  };
}

function isDir(p) {
  try {
    return statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function currentBranch(dir) {
  if (!isDir(dir)) return null;
  try {
    return execFileSync('git', ['-C', dir, 'symbolic-ref', '--short', '-q', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

// Résolu depuis le dossier du fichier : marche dans les worktrees.
function isTracked(file) {
  try {
    execFileSync('git', ['-C', dirname(file), 'ls-files', '--error-unmatch', '--', basename(file)], {
      stdio: 'ignore',
    });
    return true;
  } catch {
    return false;
  }
}

// --- Fichiers ---------------------------------------------------------------

function checkFileEdit(input, cwd) {
  const raw = input.tool_input?.file_path;
  if (typeof raw !== 'string' || raw === '') return null;
  const file = isAbsolute(raw) ? raw : resolve(cwd, raw);
  const posix = file.split(sep).join('/');
  if (!posix.includes(`/${MIGRATIONS_DIR}/`)) return null;
  if (!existsSync(file) || !isTracked(file)) return null;
  return decide(
    'deny',
    `migration commitée = immuable (ADR/api-db), créer une nouvelle migration (${basename(file)})`,
  );
}

// --- Bash ---------------------------------------------------------------------

const OPERATORS = ['&&', '||', ';', '|', '\n', '&'];

// Découpe en mots en respectant les guillemets ; les opérateurs sont des jetons à part.
function tokenize(command) {
  const tokens = [];
  let word = null;
  let i = 0;
  const push = () => {
    if (word !== null) tokens.push({ word });
    word = null;
  };
  while (i < command.length) {
    const c = command[i];
    if (c === "'") {
      const end = command.indexOf("'", i + 1);
      const stop = end === -1 ? command.length : end;
      word = (word ?? '') + command.slice(i + 1, stop);
      i = stop + 1;
    } else if (c === '"') {
      let j = i + 1;
      let s = '';
      while (j < command.length && command[j] !== '"') {
        if (command[j] === '\\' && j + 1 < command.length) j++;
        s += command[j++];
      }
      word = (word ?? '') + s;
      i = j + 1;
    } else if (c === '\\' && i + 1 < command.length) {
      word = (word ?? '') + command[i + 1];
      i += 2;
    } else if (c === ' ' || c === '\t' || c === '(' || c === ')') {
      push();
      i++;
    } else {
      const op = OPERATORS.find((o) => command.startsWith(o, i));
      if (op) {
        push();
        tokens.push({ op });
        i += op.length;
      } else {
        word = (word ?? '') + c;
        i++;
      }
    }
  }
  push();
  return tokens;
}

function segments(tokens) {
  const out = [[]];
  for (const t of tokens) {
    if (t.op) out.push([]);
    else out[out.length - 1].push(t.word);
  }
  return out.filter((s) => s.length > 0);
}

const PUSH_OPTS_WITH_VALUE = new Set(['-o', '--push-option', '--repo', '--receive-pack', '--exec']);

function pushTargetsMain(args, branch) {
  // --all / --mirror poussent toutes les branches, main comprise.
  if (args.includes('--all') || args.includes('--mirror')) return true;
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (PUSH_OPTS_WITH_VALUE.has(a)) {
      i++;
      continue;
    }
    if (a.startsWith('-')) continue;
    positional.push(a);
  }
  const refspecs = positional.slice(1);
  if (refspecs.length === 0) return branch === PROTECTED;
  return refspecs.some((spec) => {
    const s = spec.replace(/^\+/, '');
    const dst = s.includes(':') ? s.slice(s.lastIndexOf(':') + 1) : s;
    if (dst === PROTECTED || dst === `refs/heads/${PROTECTED}`) return true;
    return dst === 'HEAD' && branch === PROTECTED;
  });
}

// Analyse un segment ; renvoie une décision ou null. `dir` est le dossier courant du segment.
function checkGit(words, dir) {
  let i = 0;
  while (i < words.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i])) i++;
  if (words[i] !== 'git') return null;
  i++;
  let gitDir = dir;
  while (i < words.length && words[i].startsWith('-')) {
    const opt = words[i];
    if (opt === '-C') {
      gitDir = resolve(gitDir, words[i + 1] ?? '.');
      i += 2;
    } else if (opt === '-c' || opt === '--git-dir' || opt === '--work-tree' || opt === '--namespace') {
      i += 2;
    } else {
      i++;
    }
  }
  const sub = words[i];
  const args = words.slice(i + 1);
  if (sub === 'push') {
    if (pushTargetsMain(args, currentBranch(gitDir))) {
      return decide('deny', `git push vers ${PROTECTED} interdit : passer par une PR`);
    }
  } else if (sub === 'commit') {
    if (currentBranch(gitDir) === PROTECTED) {
      return decide('ask', `git commit sur ${PROTECTED} : confirmer (une story se commite sur sa branche)`);
    }
  }
  return null;
}

// Commandes qui affichent le contenu d'un fichier. `sed -i`, `cp`, `echo >>` restent permis :
// la mise en place d'une sandbox écrit dans .env.local sans l'afficher.
const READERS = new Set([
  'cat', 'bat', 'less', 'more', 'head', 'tail', 'grep', 'egrep', 'rg', 'ag', 'awk',
  'strings', 'xxd', 'od', 'hexdump', 'nl', 'tac', 'base64', 'source', '.', 'diff',
]);

function isSecretEnv(word) {
  const name = basename(word.replace(/^<+/, ''));
  return /^\.env($|\.|\*)/.test(name) && name !== '.env.example';
}

function readsEnv(words) {
  let i = 0;
  while (i < words.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i])) i++;
  const cmd = words[i];
  if (cmd === undefined) return false;
  const args = words.slice(i + 1);
  const printsWithSed = cmd === 'sed' && !args.some((a) => /^-[a-zA-Z]*i/.test(a) || a.startsWith('--in-place'));
  if (!READERS.has(basename(cmd)) && !printsWithSed) return false;
  return args.some(isSecretEnv);
}

function checkEnvRead(command) {
  for (const words of segments(tokenize(command))) {
    if (readsEnv(words)) {
      return decide('deny', 'lecture d’un fichier .env interdite (secrets) : lire le .env.example');
    }
  }
  return null;
}

function checkBash(input, cwd) {
  const command = input.tool_input?.command;
  if (typeof command !== 'string') return null;
  const env = checkEnvRead(command);
  if (env) return env;
  if (!/\bgit\b/.test(command)) return null;
  let dir = cwd;
  let ask = null;
  for (const words of segments(tokenize(command))) {
    if (words[0] === 'cd') {
      const target = words[1];
      if (target && target !== '-' && !target.startsWith('~')) dir = resolve(dir, target);
      continue;
    }
    const d = checkGit(words, dir);
    if (d?.hookSpecificOutput.permissionDecision === 'deny') return d;
    if (d && !ask) ask = d;
  }
  return ask;
}

// --- Entrée -------------------------------------------------------------------

async function readStdin() {
  let data = '';
  for await (const chunk of process.stdin) data += chunk;
  return data;
}

async function main() {
  let input;
  try {
    input = JSON.parse(await readStdin());
  } catch {
    return;
  }
  const cwd = typeof input.cwd === 'string' && input.cwd ? input.cwd : process.cwd();
  let result = null;
  switch (input.tool_name) {
    case 'Edit':
    case 'Write':
    case 'MultiEdit':
      result = checkFileEdit(input, cwd);
      break;
    case 'Bash':
      result = checkBash(input, cwd);
      break;
  }
  if (result) process.stdout.write(JSON.stringify(result) + '\n');
}

await main();
