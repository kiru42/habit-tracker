---
paths:
  - "**/apps/api/src/db/**/*.spec.ts"
---
# Tests — filet RLS (base seule)

## Quoi
- L'invariant générique du filet (ADR 007) : connecté en `ht_app` sans `app.user_id`, zéro
  ligne ; avec un contexte, ses seules lignes. Une table à données utilisateur ajoutée par une
  story rejoint ce test.
- **Pas la matrice des rôles** : ce fichier ne la teste pas, elle vit dans `access-policy.md`.

## Comment
- Fichier dans `apps/api/src/db/` (`rls.spec.ts`), sans l'API : connexion directe avec le
  rôle `ht_app` (`DATABASE_URL`) sur la vraie base de la sandbox (`pnpm db:up` avant).
- Les lignes de deux utilisateurs distincts sont créées avant l'assertion, pour qu'un « zéro
  ligne » prouve un refus et non une table vide.
- Contexte posé comme l'API le pose : `set_config('app.user_id', …, true)` dans une transaction.
- Jamais la connexion `ht_migrator` ni `ht_privileged` pour lire : elles contournent ce qu'on teste.

## Pas ici
- Les droits d'un rôle applicatif sur une action : `access-policy.md`.
- Une règle métier passant par une route : `api-integration.md`.

## Cycle
- Un test d'acceptation se nomme `AC<n> — …`.
- Un test figé (listé dans `docs/tests/<id>.md`) n'est jamais modifié pendant le code ; un test
  jugé faux arrête le travail et se signale.
- `Test budget` et `Test focused` se lisent dans `AGENTS.local.md`.
