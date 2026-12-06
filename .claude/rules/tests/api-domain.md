---
paths:
  - "**/apps/api/src/modules/**/*.unit.spec.ts"
---
# Tests — domaine API (unitaire)

## Quoi
- Les invariants métier écrits en fonctions TypeScript pures : série et taux hebdo (`scoring`),
  gel au downgrade et seuil des 3 habits (`habits`), signature de webhook (`billing`), refus
  d'inscription sans CGU (`auth`). La liste fait foi dans `strategie.md`, « Règles à protéger ».
- Un cas nominal, puis un refus par règle que la fonction porte ; les bornes qui comptent
  (jour local, changement de semaine, fuseau) plutôt que toutes les combinaisons.

## Comment
- Fichier `<sujet>.unit.spec.ts` à côté du code, dans `apps/api/src/modules/<m>/`.
- On appelle les fonctions exportées par l'`index.ts` du module ; l'horloge, le fuseau et
  l'état arrivent en paramètres, construits dans le test.
- Domaine pur : ni Nest, ni base, ni repository, **ni mock**. Une fonction qui a besoin d'un
  mock pour être testée n'est pas pure : elle se découpe, ou son test relève de
  `api-integration.md`.
- Une erreur métier attendue s'asserte sur son type ou son code, jamais par un `try/catch`
  qui avale l'échec.

## Pas ici
- Ce qui dépend de SQL (unicité, transaction, concurrence, RLS) : `api-integration.md` ou `db-rls.md`.
- La matrice des rôles : `access-policy.md`, seul lieu.
- Le parsing d'une requête HTTP ou un code de statut : `api-integration.md`.

## Cycle
- Un test d'acceptation se nomme `AC<n> — …`.
- Un test figé (listé dans `docs/tests/<id>.md`) n'est jamais modifié pendant le code ; un test
  jugé faux arrête le travail et se signale.
- `Test budget` et `Test focused` se lisent dans `AGENTS.local.md`.
