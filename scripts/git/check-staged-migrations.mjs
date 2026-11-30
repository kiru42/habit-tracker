#!/usr/bin/env node
// Hook git pre-commit — zéro dépendance. Une migration commitée est immuable (règle api-db) :
// tout fichier suivi sous apps/api/src/db/migrations/ modifié, supprimé, renommé ou changé de
// type dans l'index refuse le commit. Ajouter une migration reste permis, et
// meta/_journal.json peut être modifié (drizzle-kit l'enrichit à chaque génération).
// Lit l'index du dépôt courant ; chemins toujours relatifs à la racine du dépôt.
import { execFileSync } from 'node:child_process';

const MIGRATIONS = 'apps/api/src/db/migrations/';
const JOURNAL = `${MIGRATIONS}meta/_journal.json`;

const out = execFileSync('git', ['diff', '--cached', '--name-status', '-z', '-M'], {
  encoding: 'utf8',
});

// -z : statut\0chemin\0, ou pour R/C : statut\0ancien\0nouveau\0.
const fields = out.split('\0').filter((f) => f !== '');
const violations = [];
for (let i = 0; i < fields.length; ) {
  const status = fields[i];
  const kind = status[0];
  const paths = kind === 'R' || kind === 'C' ? fields.slice(i + 1, i + 3) : [fields[i + 1]];
  i += 1 + paths.length;

  if (kind === 'A' || kind === 'C') continue;
  // Pour un renommage, l'ancien chemin compte : la migration disparaît de son nom d'origine.
  const touched = paths.filter((p) => p.startsWith(MIGRATIONS));
  if (touched.length === 0) continue;
  if (kind === 'M' && touched.every((p) => p === JOURNAL)) continue;
  violations.push(`${status}\t${paths.join(' -> ')}`);
}

if (violations.length > 0) {
  process.stderr.write(
    'Migration commitée = immuable (règle api-db) : créer une nouvelle migration au lieu de\n' +
      'modifier, supprimer ou renommer une existante.\n' +
      violations.map((v) => `  ${v}\n`).join(''),
  );
  process.exit(1);
}
