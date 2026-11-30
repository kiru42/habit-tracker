---
paths:
  - "**/packages/api-client/**"
---
# API client — contrat généré

- `openapi.json` et `src/schema.d.ts` sont générés : jamais édités à la main. Les régénérer avec `pnpm contract` après tout changement de route ou de schéma côté API.
- `pnpm contract:check` échoue si le contrat commité n'est plus à jour : le contrat régénéré part dans le commit de la story.
- `src/index.ts` n'expose que `createApiClient` et les types générés ; aucune logique métier ici.

Anchor: packages/api-client/src/index.ts
