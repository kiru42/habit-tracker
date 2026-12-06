---
paths:
  - "**/apps/api/src/db/**"
  - "**/apps/api/drizzle.config.ts"
  - "**/apps/api/src/modules/*/schema.ts"
  - "**/infra/postgres/**"
---
# API db — connexion, schéma, migrations

- Tables déclarées dans le `schema.ts` du module propriétaire ; un module n'importe jamais les tables d'un autre.
- Migration générée : `pnpm --filter api db:generate --name <slug>`. Migration SQL écrite à la main (RLS, `FORCE`, grants) : `pnpm --filter api db:generate --custom --name <slug>`, puis remplir le fichier créé. Jamais un fichier de migration créé à la main, jamais `drizzle-kit push`, jamais d'édition de `migrations/meta/` ni d'une migration déjà appliquée.
- Appliquer : `pnpm --filter api db:migrate` (rôle `ht_migrator`, `DATABASE_MIGRATIONS_URL`). Sandbox neuve : `pnpm --filter api db:reset` (local uniquement).
- Une migration reste compatible avec la version en cours : ajouter avant de retirer ; une suppression de colonne vient dans une migration ultérieure. Elle fait l'objet de son propre commit et passe la story en track `full`.
- Toute table à données utilisateur : `ENABLE` et `FORCE ROW LEVEL SECURITY`, politiques sur `current_setting('app.user_id', true)`, `GRANT` au rôle `ht_app` dans la même migration.
- L'API se connecte avec `ht_app` (`DATABASE_URL`). La connexion `privileged` (`ht_privileged`) ne s'importe que depuis `billing`, `reminders`, `groups` (ADR 008).
- Rôles du cluster : uniquement dans `infra/postgres/01-roles.sql`. Un nouveau rôle ou privilège passe par un ADR qui complète 007/008 ; le fichier ne contient que des mots de passe locaux.
- Ce script n'est rejoué que sur un volume neuf (`docker compose down -v`) ; en production, étape manuelle à ajouter dans `docs/deployment.md`.

Anchor: apps/api/src/db/db.module.ts
