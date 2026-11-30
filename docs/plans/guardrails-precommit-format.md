---
validated: yes
track: chore
---
# Plan — Chore guardrails-precommit-format

Branch: `chore/guardrails-precommit-format`

## Goal
Le hook git `pre-commit` lance aussi le typage et les tests unitaires liés aux fichiers
indexés ; le hook de l'agent `PostToolUse` formate aussi `apps/web`.

## Done when
- `.husky/pre-commit` enchaîne : migrations → secretlint → `pnpm typecheck` (inclut le lint,
  remplace `pnpm lint`) → `vitest related --run --passWithNoTests` sur les fichiers indexés.
- Si un fichier indexé est sous `apps/api/`, la sonde PostgreSQL (port `DB_PORT`, 5433 par
  défaut) tourne avant les tests et refuse le commit avec le message `pnpm db:up` si la base
  ne répond pas. Aucun fichier indexé testable → pas de tests lancés, commit accepté.
- `apps/web` a `prettier` en devDependency (même version que `apps/api`) et un `.prettierrc`
  identique à celui d'`apps/api` ; `scripts/claude/post-tool-use.mjs` reformate un `.tsx` du
  web (vérifié en simulant le hook).
- Le code web existant est reformaté une fois (`prettier --write src`), dans le même commit,
  pour qu'une première édition par l'agent ne produise pas un diff de formatage parasite.
- `pre-push` inchangé (suite complète).

## Files
- `.husky/pre-commit`
- `apps/web/package.json`, `pnpm-lock.yaml`
- `apps/web/.prettierrc` (nouveau), `apps/web/.prettierignore` si nécessaire
- `apps/web/src/**` (reformatage seul, aucun changement de code)
- `scripts/claude/post-tool-use.mjs` : commentaire d'en-tête seulement (« apps/api seul »)
- `docs/plans/guardrails-precommit-format.md`

## Escalation check
- Code produit qui change un comportement : non (reformatage seul).
- Migration : non. Autorisation : non. Contrat d'API : non. Règle métier : non.
- Dépendance d'exécution : non — `prettier` est une devDependency d'outillage.

## Verification
- `bash -n .husky/pre-commit` (syntaxe).
- Le commit du chore passe lui-même par le nouveau `pre-commit` (typecheck + tests liés).
- Simulation du hook PostToolUse sur un `.tsx` mal indenté d'un fichier temporaire → reformaté.
- `pnpm --filter web typecheck && pnpm --filter web lint` après reformatage.
- Pas de suite complète, pas d'E2E, pas de build : rien de produit ne change.

## Tasks (ordered)
1. [x] `.husky/pre-commit` : typecheck à la place du lint, sonde DB conditionnelle, `vitest related`.
2. [x] `apps/web` : `pnpm --filter web add -D prettier@<version d'apps/api>`, `.prettierrc`.
3. [x] Reformater `apps/web/src`, vérifier typecheck + lint web.
4. [x] Mettre à jour le commentaire d'en-tête de `post-tool-use.mjs`.
5. [x] Vérifications ci-dessus, enregistrées dans `docs/verif/guardrails-precommit-format.md`.
