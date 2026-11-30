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
- Tests : `*.spec.ts` à côté du code. Ils passent par l'interface du module (route HTTP via `supertest` sur `setupApp(...)`, ou fonctions exportées par `index.ts`) et la vraie base de la sandbox ; jamais de mock de Drizzle. Un test d'acceptation se nomme `AC<n> — …`.

Anchor: apps/api/src/modules/health/
