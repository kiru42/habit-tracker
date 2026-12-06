---
validated: yes
track: chore
---
# Plan — Chore health-test-neutralization

Branch: `chore/health-test-neutralization`

## Goal
Noter dans `strategie.md` le contrôle par neutralisation de la règle Bootstrap (0 rouge), et
corriger `health.int.spec.ts` pour qu'il rougisse quand la base n'est pas sondée.

## Done when
- `health.int.spec.ts` contient un second cas : application montée avec un `DATABASE_URL`
  local injoignable (`127.0.0.1`, port fermé — accepté par la garde locale) → `GET /api/health`
  ne répond pas 200. Sans mock de Drizzle ni du service ; `process.env.DATABASE_URL` restauré
  après le cas.
- `pnpm exec vitest run apps/api/src/modules/health/health.int.spec.ts` : `Tests 2 passed (2)`, sortie 0.
- Contre-preuve (contexte principal, après le chore, pas l'implementer) : ligne
  `await this.health.pingDatabase();` supprimée → au moins 1 rouge ; restauré,
  `git diff --exit-code` sur le contrôleur sort à 0.
- `strategie.md` a une section « Contrôles par neutralisation » : date (2026-12-06), règle
  Bootstrap, neutralisation, fichier lancé, 0 rouge avant correction, nombre de rouges après.

## Files
- `apps/api/src/modules/health/health.int.spec.ts`
- `.claude/rules/tests/strategie.md`
- `docs/plans/health-test-neutralization.md`

## Escalation check
- Code produit qui change de comportement : non (le contrôleur n'est touché que le temps de la contre-preuve, restauré).
- Migration : non. Autorisation : non. Contrat d'API : non. Règle métier : non.
- Dépendance d'exécution ajoutée : non.

## Verification
`pnpm db:up` puis le seul fichier `health.int.spec.ts` (`Test focused`), une fois après
l'écriture ; `pnpm typecheck` une fois (le fichier de test est typé). Pas de suite complète,
pas d'E2E : rien d'autre ne change.

## Tasks (ordered)
1. [x] Ajouter à `health.int.spec.ts` le cas « base injoignable → pas 200 », sans mock.
2. [x] Lancer le fichier : 2 passed, sortie 0 ; `pnpm typecheck` sortie 0.
3. [x] Ajouter la section « Contrôles par neutralisation » à `strategie.md` (rouges après : laissé à compléter par la contre-preuve du contexte principal).
