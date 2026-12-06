---
paths:
  - "**/apps/api/src/modules/**"
---
# API modules — une capacité métier par dossier

- Un module = `apps/api/src/modules/<module>/` : `<module>.module.ts`, `<module>.controller.ts`, services, `schema.ts` (ses tables), `index.ts`. Fichiers en kebab-case, imports relatifs terminés par `.js` (ESM).
- `index.ts` est la seule entrée du module : il exporte le module Nest et les types, fonctions et invariants que les appelants doivent connaître. Jamais un import des internes d'un autre module (dependency-cruiser bloque).
- Un nouveau module s'enregistre dans `src/app.module.ts` par son `index.ts`.
- Entrées validées par un schéma Zod : `@Body({ schema })`, `@Param('id', { schema })`, `@Query({ schema })`. Réponse décrite par `@ApiOkResponse({ schema: toOpenApiSchema(schema) })` (`src/common/openapi-schema.ts`). Après tout changement de route : `pnpm contract`, et `packages/api-client` part dans le même commit.
- Accès base : `@InjectDrizzle()` (type `NodePgDatabase`), jamais un pool créé dans le module. Pas de repository abstrait au-dessus de Drizzle.
- Domaine à invariants (habits, scoring, groups, billing) : fonctions TypeScript pures qui reçoivent horloge, fuseau et état en paramètres, sans Nest ni base.
- Tests : à côté du code, par l'interface du module. Domaine : `*.unit.spec.ts`, fonctions pures exportées par `index.ts`, sans base, sans repository ni mock (`tests/api-domain.md`). Intégration, seulement quand SQL l'exige : `*.int.spec.ts`, route HTTP via `supertest` sur `setupApp(...)` et vraie base de la sandbox, jamais de mock de Drizzle (`tests/api-integration.md`). Matrice des rôles : `auth/access-policy.spec.ts` seul (`tests/access-policy.md`). Un test d'acceptation se nomme `AC<n> — …`.
- Helpers : un helper reste dans son module (fichier à côté du service) ; il ne descend dans `src/common/` que lorsqu'un 2e module en a besoin.
- Validation : une seule fois, à la frontière (requête HTTP, webhook) par le schéma Zod ; à l'intérieur, les types sont de confiance, jamais re-validés. Une règle métier est un invariant du domaine (fonction pure, erreur métier), pas un raffinement Zod.
- Erreurs : l'exception Nest qui correspond au cas (`NotFoundException`, `ConflictException`, `ForbiddenException`…), levée par le module. Jamais un `try/catch` qui construit un statut, jamais un filtre d'exception maison ; l'imprévu remonte tel quel en 500. Chaque erreur métier est documentée dans `index.ts`.

Anchor: apps/api/src/modules/health/
