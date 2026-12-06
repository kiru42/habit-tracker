---
validated: yes
track: chore
---
# Plan — Chore e2e-smoke-neutralization

Branch: `chore/e2e-smoke-neutralization`

## Goal
Ajouter la neutralisation E2E du smoke test : casser temporairement la règle « la SPA charge et
joint l'API », relancer `apps/web/e2e/smoke.spec.ts` seul, restaurer le code et noter le
résultat dans la table « Contrôles par neutralisation » de `.claude/rules/tests/strategie.md`.

## Done when
- Deux neutralisations lancées, une par côté de la règle, chacune avec `smoke.spec.ts` seul,
  et chacune **atteint le test** (Playwright affiche un test exécuté, pas une erreur de webServer) :
  - **N1, côté API** : `check()` de `health.controller.ts` répond 200 avec `status: 'ko'` au
    lieu de `'ok'` (cast si le typage l'exige ; la readiness du webServer reste 2xx). Attendu :
    rouge sur l'assertion `API : ok` (la SPA affiche `API : indisponible`).
  - **N2, côté SPA** : `homeLoader` ne fait plus l'appel et renvoie `{ apiStatus: 'ok' }` en
    dur, **l'import `api` retiré aussi** pour que le build passe. Attendu possible : vert.
- Après chaque neutralisation, code restauré : `git diff --exit-code -- apps/` sort à 0.
- `strategie.md` a deux lignes de plus dans « Contrôles par neutralisation » (date, règle,
  neutralisation, fichier lancé, rouges constatés tels que Playwright les affiche, restauration).
  La ligne N1 mentionne aussi le premier essai (`/api/health` → 500) : rouge seulement par la
  readiness du webServer de `playwright.config.ts`, 0 test lancé.
- Un N2 resté vert est **noté tel quel et remonté à l'humain**, le spec n'est pas modifié ici.
- Le diff de la branche ne touche que `strategie.md` et ce plan.

Amendement validé par l'humain après le premier passage (N1 bloqué par la readiness, N2 non
compilé : 0 test lancé dans les deux cas).

## Files
- `.claude/rules/tests/strategie.md` (table « Contrôles par neutralisation »)
- `docs/plans/e2e-smoke-neutralization.md` (cases cochées)
- Temporaires, restaurés avant le commit : `apps/api/src/modules/health/health.controller.ts`,
  `apps/web/src/pages/home/api/home-loader.ts`

## Escalation check
- Code produit qui change un comportement : non (neutralisations restaurées, rien de commité)
- Migration de schéma : non
- Autorisation : non
- Contrat d'API : non
- Règle métier : non
- Dépendance d'exécution ajoutée ou montée : non

## Verification
`pnpm e2e e2e/smoke.spec.ts` une fois par neutralisation (2 runs) — c'est l'objet de la chore.
Avant chaque run, rien n'écoute sur 3000 ni 5173 (sinon Playwright réutilise un serveur
existant et teste l'ancien build). `git diff --exit-code -- apps/` après chaque restauration.
Pas de suite unitaire, de typecheck ni de build : aucun code n'est commité.

## Tasks (ordered)
1. [x] Vérifier que rien n'écoute sur 3000 et 5173 (`lsof -iTCP:3000 -iTCP:5173 -sTCP:LISTEN`).
2. [x] Premier passage (N1 en 500, N2 sans retirer l'import) : 0 test lancé, code restauré.
3. [x] Vérifier à nouveau 3000 et 5173 libres.
4. [x] N1 amendé : `check()` → 200 `status: 'ko'`, `pnpm e2e e2e/smoke.spec.ts`, noter sortie et rouges, restaurer, `git diff --exit-code -- apps/` → 0.
5. [x] N2 amendé : `homeLoader` en dur + import retiré, `pnpm e2e e2e/smoke.spec.ts`, noter sortie et rouges, restaurer, `git diff --exit-code -- apps/` → 0.
6. [x] Ajouter les deux lignes à la table de `strategie.md`, puis le commit unique.
