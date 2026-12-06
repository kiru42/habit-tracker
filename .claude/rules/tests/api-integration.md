---
paths:
  - "**/apps/api/src/modules/**/*.int.spec.ts"
---
# Tests — intégration API (route HTTP, vraie base)

## Quoi
- Seulement ce que SQL ou la pile HTTP décide et qu'aucun test pur ne voit : contrainte
  d'unicité (une validation par habit et par jour local), transaction, arrivées simultanées
  (seuil des 3 habits, 10 membres), effacement en cascade, idempotence et désordre des
  webhooks, mot de passe jamais stocké en clair, lien de réinitialisation consommé.
- Ce que fait l'adapter et que le domaine ne fait pas : parsing de la requête par le schéma
  Zod, correspondance erreur métier → statut HTTP.
- Un invariant déjà couvert en `*.unit.spec.ts` n'est pas rejoué ici.

## Comment
- Fichier `<sujet>.int.spec.ts` à côté du code, dans `apps/api/src/modules/<m>/`.
- Vraie application : `Test.createTestingModule({ imports: [AppModule] })`, puis
  `setupApp(...)`, requêtes par `supertest` sous `/api`. Vraie base de la sandbox
  (`pnpm db:up` avant), jamais de mock de Drizzle.
- Données créées par le test lui-même (utilisateur unique), lues ensuite par la route ou par
  la fonction du module, jamais par une requête SQL écrite dans le test.
- Exemple : `apps/api/src/modules/health/health.int.spec.ts`.

## Pas ici
- **La matrice des rôles** : ce fichier ne la teste pas. Au plus un cas vérifie qu'un refus de
  la policy devient un 403, jamais par rôle ni par règle. Matrice : `access-policy.md`.
- Le filet RLS interrogé sans l'API : `db-rls.md`.
- Un calcul pur (série, taux, seuil, signature) : `api-domain.md`.

## Cycle
- Un test d'acceptation se nomme `AC<n> — …`.
- Un test figé (listé dans `docs/tests/<id>.md`) n'est jamais modifié pendant le code ; un test
  jugé faux arrête le travail et se signale.
- `Test budget` et `Test focused` se lisent dans `AGENTS.local.md`.
