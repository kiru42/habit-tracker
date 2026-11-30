---
validated: yes
track: chore
---
# Plan — Chore guardrails-hardening

Branch: `chore/guardrails-hardening`

## Goal
Compléter les garde-fous (hooks git, permissions et hooks de l'agent, lint d'architecture)
selon l'audit de la grille des 5 couches.

## Done when
- Hook git `pre-commit` : lance `pnpm lint` après le scan des secrets.
- Hook git `pre-push` : refuse tout push dont la ref distante est `refs/heads/main`, lance
  `pnpm build` avant `pnpm test`, et ne mentionne plus `--no-verify`.
- `.claude/settings.json` : `deny` contient `Bash(rm -rf*)`, `Bash(git push * main)`, `Bash(git push * main *)`, `Bash(git push *:main*)` (resserré : pas de faux positif sur `chore/maintenance`),
  `Bash(git push --force*)` ; `allow` contient `Bash(pnpm test*)`, `Bash(pnpm exec vitest run*)`,
  `Bash(pnpm lint*)`, `Bash(pnpm typecheck*)`, `Bash(pnpm build*)`.
- Hook de l'agent `PreToolUse` : refuse un Edit/Write/MultiEdit sur un chemin de
  `Protected paths` (lu dans `AGENTS.local.md`), qui vaut
  `["packages/api-client/openapi.json", "packages/api-client/src/schema.d.ts"]` ; 3 cas de test
  ajoutés (protégé → deny, non protégé → rien, `[]` → rien).
- Hook de l'agent `PostToolUse` sur `Edit|Write|MultiEdit` : lance `prettier --write` sur le
  fichier modifié **seulement si** une config Prettier existe entre son dossier et la racine du
  dépôt (aujourd'hui `apps/api/` uniquement — pas de reformatage du web aux réglages par défaut).
  Ne bloque jamais : échec → exit 0, rien sur stdout.
- `apps/api/.dependency-cruiser.cjs` : règle `no-db-from-controller` (un `*.controller.ts`
  n'importe ni `src/db/`, ni `src/modules/*/schema.ts`, ni `drizzle-orm`) ; prouvée par un
  import temporaire dans `health.controller.ts` qui fait échouer `pnpm --filter api lint`, puis
  retiré.

## Files
- `.husky/pre-commit`, `.husky/pre-push`
- `.claude/settings.json`
- `scripts/claude/pre-tool-use.mjs`, `scripts/claude/pre-tool-use.test.mjs`
- `scripts/claude/post-tool-use.mjs` (nouveau)
- `apps/api/.dependency-cruiser.cjs`
- `AGENTS.local.md` (ligne `Protected paths` seulement)
- `docs/plans/guardrails-hardening.md`
- `apps/api/src/modules/health/health.controller.ts`, `health.module.ts`, `health.service.ts` (nouveau)
  — amendement validé par l'humain : la requête `select 1` passe dans un service, comportement
  de `/api/health` et contrat inchangés.

## Escalation check
- Code produit qui change un comportement : non (outillage seul).
- Migration : non. Autorisation : non (permissions de l'agent, pas du produit).
- Contrat d'API : non. Règle métier : non.
- Refactor health : aucun changement de comportement ni de contrat (`pnpm contract:check` vert).
- Dépendance ajoutée : non (Prettier est déjà dans `apps/api`, résolu depuis le dossier du fichier).

## Verification
- `node --test scripts/claude/pre-tool-use.test.mjs` (hook de l'agent PreToolUse).
- `sh -n .husky/pre-commit .husky/pre-push` + refus du push vers main simulé en passant une
  ligne de refs sur stdin au script (`echo "x y refs/heads/main z" | sh .husky/pre-push`).
- `post-tool-use.mjs` lancé à la main sur un fichier api mal formaté (reformaté) et un
  fichier web (inchangé).
- `pnpm --filter api lint` : vert, puis rouge avec l'import temporaire, puis vert.
- `pnpm exec vitest run apps/api/src/modules/health/health.spec.ts` et `pnpm contract:check` (refactor health).
- `node -e` qui parse `.claude/settings.json`.
Ni suite complète ni e2e : aucun code produit ne change.

## Tasks (ordered)
1. [x] Hooks git `pre-commit` et `pre-push`.
2. [x] `.claude/settings.json` : deny, allow, hook PostToolUse.
3. [x] `Protected paths` dans `AGENTS.local.md` + lecture dans `pre-tool-use.mjs` + tests.
4. [x] `post-tool-use.mjs`.
5. [x] Règle `no-db-from-controller` + preuve rouge/vert.
6. [x] Enregistrement de vérification `docs/verif/guardrails-hardening.md`, commit unique `chore: …`.
