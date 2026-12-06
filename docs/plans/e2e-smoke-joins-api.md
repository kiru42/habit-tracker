---
validated: yes
track: chore
---
# Plan — Chore e2e-smoke-joins-api

Branch: `chore/e2e-smoke-joins-api`

## Goal
Renforcer `apps/web/e2e/smoke.spec.ts` pour qu'il exige que la page reçoive une réponse 200 de
`/api/health` en plus de l'affichage `API : ok`, puis relancer N2 (qui doit devenir rouge) et
mettre à jour la table « Contrôles par neutralisation » de `.claude/rules/tests/strategie.md`.

## Done when
- `smoke.spec.ts` : avant `page.goto('/')`, une attente de la réponse dont le chemin est
  `/api/health` (`page.waitForResponse`, prédicat sur `new URL(r.url()).pathname`) ; après, une
  assertion que son statut est 200. Les deux assertions existantes (titre, `API : ok`) restent.
  Le titre du test reste le même. Aucun `waitForTimeout`, aucun `data-testid`.
- Run 0, code intact : `pnpm e2e e2e/smoke.spec.ts` sort à 0, 1 passed.
- Run N2 (`homeLoader` renvoie `{ apiStatus: 'ok' }` en dur, import `api` retiré) : sort à 1,
  1 failed, l'échec porte sur l'attente de `/api/health` (pas sur le webServer).
- Run N1 (`check()` répond 200 `status: 'ko'`, cast) : sort à 1, 1 failed — on revérifie
  parce que le spec a changé.
- Après chaque neutralisation : `git diff --exit-code -- apps/api apps/web/src` sort à 0.
- `strategie.md` : la ligne N2 passe de « 0 rouge, remonté à l'humain » à ses rouges après
  correction (colonne « Rouges après correction » : 1 sur 1, message Playwright tel quel) ; la
  ligne N1 garde son résultat, complété si le run N1 diffère.
- Le diff de la branche ne touche que `smoke.spec.ts`, `strategie.md` et ce plan.

## Files
- `apps/web/e2e/smoke.spec.ts`
- `.claude/rules/tests/strategie.md` (lignes N1/N2 de « Contrôles par neutralisation »)
- `docs/plans/e2e-smoke-joins-api.md`
- Temporaires, restaurés avant le commit : `apps/api/src/modules/health/health.controller.ts`,
  `apps/web/src/pages/home/api/home-loader.ts`

## Escalation check
- Code produit qui change un comportement : non (spec de test + doc ; neutralisations restaurées)
- Migration de schéma : non
- Autorisation : non
- Contrat d'API : non
- Règle métier : non
- Dépendance d'exécution ajoutée ou montée : non

## Point de règle
`web-e2e.md` dit « Attente : uniquement par les assertions web-first ; jamais de
`waitForTimeout` ». `waitForResponse` n'est pas une attente à durée fixe : c'est l'observation
d'un effet réseau, asserté ensuite (statut 200). Validé par l'humain avec ce plan ; la rule
n'est pas modifiée ici.

## Verification
`pnpm e2e e2e/smoke.spec.ts` trois fois — intact, N2, N1 — c'est l'objet de la chore. Avant
chaque run, rien n'écoute sur 3000 ni 5173. Le hook pre-commit lance typecheck et lint.

## Tasks (ordered)
1. [x] Vérifier 3000 et 5173 libres (`lsof -iTCP:3000 -iTCP:5173 -sTCP:LISTEN`).
2. [x] Modifier `smoke.spec.ts` (attente + assertion 200 sur `/api/health`).
3. [x] Run 0 intact → sortie 0, 1 passed.
4. [x] N2 : neutraliser, run, noter sortie et rouges, restaurer, `git diff --exit-code -- apps/api apps/web/src` → 0.
5. [x] N1 : neutraliser, run, noter sortie et rouges, restaurer, `git diff --exit-code -- apps/api apps/web/src` → 0.
6. [x] Mettre à jour les lignes N1/N2 de `strategie.md`, puis le commit unique (`test: …`).
