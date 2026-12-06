---
validated: yes
track: chore
---
# Plan — Chore test-foundation

Branch: `chore/test-foundation`

## Goal
Poser le socle des deux premiers niveaux de tests (unitaire, intégration sur vraie base
locale) avec une commande par niveau, une commande de reset, et une garde qui interdit aux
tests et au reset de viser une base non locale. Seed reporté à s02 (aucune table n'existe).

## Done when
- `pnpm test:unit` lance `local-database.unit.spec.ts` (et les futurs `*.unit.spec.ts`,
  `*.test.tsx`), sans base ni réseau, et sort à 0 — y compris base arrêtée.
- `pnpm test:int` lance `health.int.spec.ts` (et les futurs `*.int.spec.ts`, `src/db/`,
  `access-policy.spec.ts`) et sort à 0 base démarrée ; sort ≠ 0 après `docker compose stop db` ;
  repasse à 0 après `pnpm db:up`.
- `DATABASE_URL` sur un hôte non local → `pnpm test:int` sort ≠ 0 avant toute connexion
  (essai par variable d'environnement, sans toucher `.env.local`).
- `pnpm db:reset` existe à la racine ; le reset et la config de test partagent la même garde.
  Le reset l'applique à `DATABASE_URL` et à `DATABASE_ADMIN_URL` (l'URL qui exécute le drop).
  L'hôte visé est montré avant tout lancement du reset.
- `pnpm exec vitest run apps/api/src/common/local-database.unit.spec.ts` lance 1 seul fichier, sort à 0.
- `.claude/rules/tests/strategie.md` liste `test:unit`, `test:int`, `db:reset`, et note le seed
  comme reporté à s02.

## Files
- `apps/api/src/common/local-database.ts` (nouveau) — `assertLocalDatabaseUrl(url)`, pure
- `apps/api/src/common/local-database.unit.spec.ts` (nouveau)
- `apps/api/vitest.config.ts` — appelle la garde si `DATABASE_URL` est défini
- `apps/api/scripts/db-reset.mjs` — remplace son contrôle d'hôte par la garde partagée
  (2e consommateur : justifie `common/`)
- `package.json` (racine) — scripts `test:unit`, `test:int`, `db:reset`
- `.claude/rules/tests/strategie.md` — table « Définition de fini » + seed reporté

## Escalation check
- Code produit qui change un comportement : non (outillage de test et script local)
- Migration : non · Autorisation : non · Contrat API : non · Règle métier : non
- Dépendance ajoutée ou montée : non

## Verification
Une fois chacune, codes de sortie consignés dans `docs/verif/test-foundation.md` :
`pnpm test:unit` · `pnpm test:int` · `docker compose stop db` puis `pnpm test:int` (attendu ≠ 0)
et `pnpm test:unit` (attendu 0) · `pnpm db:up` puis `pnpm test:int` (0) ·
`DATABASE_URL=postgres://x:x@db.example.com:5432/x pnpm test:int` (attendu ≠ 0) ·
Test focused sur un fichier (0) · `pnpm typecheck` (0).
Pas de `db:reset` lancé (rien à prouver sans table ; il aurait besoin de l'accord du membre).

## Tasks (ordered)
1. [x] `local-database.ts` + son test unitaire (localhost, 127.0.0.1 acceptés ; autre hôte, URL invalide refusés)
2. [x] Garde branchée dans `apps/api/vitest.config.ts` et `apps/api/scripts/db-reset.mjs` (sur `DATABASE_URL` et `DATABASE_ADMIN_URL`)
3. [x] Scripts racine `test:unit`, `test:int`, `db:reset` ; filtrage vérifié (fichiers lancés listés)
4. [x] `strategie.md` mis à jour
5. [x] Vérifications ci-dessus, codes de sortie consignés
