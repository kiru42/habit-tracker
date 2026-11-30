---
validated: yes
track: chore
---
# Plan — Chore git-hooks-guardrails

Branch: `chore/git-hooks-guardrails`

## Goal
Poser en hook git (husky) trois règles qui doivent tenir pour l'humain comme pour l'agent :
aucun secret commité, migration commitée immuable, messages en Conventional Commits.

## Done when
- `git commit` d'un fichier indexé contenant un secret (clé privée PEM, clé AWS factice) →
  refusé (exit ≠ 0) ; le même commit sans le secret passe. `.env.example` passe.
- Un fichier déjà suivi sous `apps/api/src/db/migrations/` modifié, supprimé ou renommé
  dans l'index → commit refusé ; une migration ajoutée (fichier `A`) avec
  `meta/_journal.json` modifié → accepté. Prouvé par des tests `node --test` sur dépôts
  temporaires (aucune migration n'existe encore dans le dépôt).
- `commitlint` refuse `mauvais message` et accepte `feat(s04): x`, `test(s04): acceptance tests`,
  `chore: …`, `docs: …` ; les 15 derniers messages non-merge de `main` passent.
- Les trois contrôles tournent via `.husky/pre-commit` et `.husky/commit-msg`, observés sur un
  vrai `git commit` dans le worktree.
- `Secret scan` de `AGENTS.local.md` renseigné avec la commande réellement utilisée.

## Files
- `.husky/pre-commit` (nouveau), `.husky/commit-msg` (nouveau)
- `scripts/git/check-staged-migrations.mjs` + `scripts/git/check-staged-migrations.test.mjs` (nouveaux)
- `commitlint.config.js` (nouveau), `.secretlintrc.json` (nouveau)
- `package.json`, `pnpm-lock.yaml` (devDependencies racine : `secretlint@^14.1.0`,
  `@secretlint/secretlint-rule-preset-recommend@^13.1.0`, `@commitlint/cli@^21.3.0`,
  `@commitlint/config-conventional@^21.3.0`)
- `AGENTS.local.md` (ligne `Secret scan`)
- `docs/plans/git-hooks-guardrails.md` (cases cochées)
- Déjà modifiés, repris de `main` (lecture des `.env` interdite à l'agent) : `.claude/settings.json`,
  `scripts/claude/pre-tool-use.mjs`, `scripts/claude/pre-tool-use.test.mjs` — inclus tels quels,
  vérifiés par `node --test scripts/claude/pre-tool-use.test.mjs`

## Escalation check
- Code produit qui change de comportement : non (outillage git uniquement)
- Migration de schéma : non · Autorisation : non · Contrat d'API : non · Règle métier : non
- Dépendance d'exécution ajoutée : non — dépendances de développement à la racine
  (outillage transverse, autorisé par les conventions)

## Verification
Une fois chacun : `node --test scripts/git/check-staged-migrations.test.mjs` ; commitlint sur
les messages de « Done when » et `pnpm exec commitlint --from HEAD~15 --to HEAD` (merges
ignorés) ; un vrai `git commit` refusé puis accepté pour le secret et le message, annulé ensuite
(`git reset`) ; `pnpm exec secretlint` sur `apps/*/.env.example`. Pas de suite complète ni
d'e2e : aucun code produit n'est touché.

## Tasks (ordered)
1. [x] Ajouter les 4 devDependencies à la racine (`pnpm add -D -w`), vérifier les versions installées
2. [x] `.secretlintrc.json` (preset recommend) ; `.husky/pre-commit` scanne les fichiers indexés (ACM) avec secretlint
3. [x] `scripts/git/check-staged-migrations.mjs` (refuse M/D/R sous migrations/, sauf `meta/_journal.json`) + tests node --test sur dépôts temporaires ; appel depuis `.husky/pre-commit`
4. [x] `commitlint.config.js` (config-conventional) ; `.husky/commit-msg` lance `pnpm exec commitlint --edit "$1"`
5. [x] Renseigner `Secret scan` dans `AGENTS.local.md` (commande qui scanne `$ZTP_SCAN_DIR`), vérifiée en l'exécutant
6. [x] Vérifications ci-dessus, résultats dans `docs/verif/git-hooks-guardrails.md`
