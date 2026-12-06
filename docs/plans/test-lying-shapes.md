---
validated: yes
track: chore
---
# Plan — Chore test-lying-shapes

Branch: `chore/test-lying-shapes`

## Goal
Traiter les deux formes de tests qui mentent relevées le 2026-12-06 et consigner le contrôle par
neutralisation de la garde « base locale » dans la stratégie.

## Done when
- `apps/api/src/modules/health/health.int.spec.ts` : le cas « base injoignable » vérifie
  `response.status` **égal à 500** (Nest sans filtre d'exception : une erreur non-HTTP de Drizzle
  donne 500, règle `api-bootstrap`). Plus aucune assertion `not.toBe(200)`. Un 404 (route ou
  préfixe cassé) rend désormais ce test rouge.
- `apps/web/src/pages/home/ui/home-page.test.tsx` supprimé : il renvoie la valeur du loader
  fourni, la page n'a aucune logique propre (règle `web-component` : « presque rien », trois
  conditions non remplies), et « la SPA charge et joint l'API » est déjà tenu par
  `apps/web/e2e/smoke.spec.ts`. `.claude/rules/tests/web-component.md` et
  `.claude/rules/tests/strategie.md` ne le citent plus comme exemple (aucune autre référence :
  `grep -r home-page.test` ne renvoie que l'historique sous `docs/`).
- `.claude/rules/tests/strategie.md` :
  - table « Règles à protéger » : une ligne « Outillage de test — la configuration de test et
    `db:reset` refusent une base non locale », niveau unitaire, fichier
    `apps/api/src/common/local-database.unit.spec.ts` (existant) ;
  - table « Contrôles par neutralisation » : la ligne du 2026-12-06 sur la garde (1 rouge sur 3,
    `× refuse un hôte non local`, code restauré, `git diff --exit-code` 0).

## Files
- `apps/api/src/modules/health/health.int.spec.ts`
- `apps/web/src/pages/home/ui/home-page.test.tsx` (suppression)
- `.claude/rules/tests/web-component.md`
- `.claude/rules/tests/strategie.md`
- `docs/plans/test-lying-shapes.md`

## Escalation check
- Code produit qui change de comportement : non (tests et règles seulement).
- Migration de schéma : non. Autorisation : non. Contrat d'API : non.
- Règle métier : non. Dépendance d'exécution : non.

## Verification
Une seule fois, après `pnpm db:up` :
- `pnpm exec vitest run apps/api/src/modules/health/health.int.spec.ts` → 2 passés, sortie 0.
- Neutralisation de la nouvelle assertion : dans le spec, remplacer le chemin `/api/health` du
  cas « base injoignable » par `/api/health-absent` → ce test rougit (404 ≠ 500) ; restaurer,
  `git diff --exit-code` sur le fichier → 0 (après commit) ou retour au contenu voulu.
- `grep -rn "home-page.test" .claude apps` → aucune sortie.
Rien d'autre : ni suite complète, ni E2E, ni build — aucun code produit ne change.

## Tasks (ordered)
1. [x] health.int.spec.ts : `expect(response.status).toBe(500)` à la place de `not.toBe(200)`, commentaire du cas mis à jour.
2. [x] Supprimer home-page.test.tsx ; retirer sa mention d'exemple dans web-component.md.
3. [x] strategie.md : ligne « Règles à protéger » pour la garde, ligne « Contrôles par neutralisation » du 2026-12-06.
4. [x] Vérification ci-dessus, résultats consignés dans docs/verif/test-lying-shapes.md.
