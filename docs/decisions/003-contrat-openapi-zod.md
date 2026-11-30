# ADR 003 — Contrat OpenAPI exécutable : Zod côté API, client généré côté SPA

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Le contrat exécutable est le filet qui attrape les appels vers des routes inexistantes
(`docs/choix.md`). NestJS 12 valide nativement les schémas Standard Schema
(`StandardSchemaValidationPipe`, `@Body({ schema })`) et `@nestjs/swagger` les lit sans
plugin du compilateur.

## Decision
- Entrées validées par des schémas **Zod 4**, `StandardSchemaValidationPipe` global
  (`src/app.setup.ts`). Réponses décrites par `@ApiOkResponse({ schema: toOpenApiSchema(s) })`
  (`src/common/openapi-schema.ts`).
- Contrat généré par le code : `pnpm --filter api openapi` écrit
  `packages/api-client/openapi.json`, **versionné**.
- Client : `openapi-typescript` (types) + `openapi-fetch` (appel), exposé par
  `@habit-tracker/api-client`. La SPA n'appelle l'API que par ce client.
- `pnpm contract:check` régénère et échoue si `packages/api-client` diffère du commit : bloque
  le merge en CI.
- Swagger UI n'est pas servi (le document serait public en production, guards compris).

## Considered options
- DTO `class-validator` + plugin CLI de `@nestjs/swagger` — rejeté : dépend de l'API du
  compilateur TypeScript, incertaine avec TypeScript 7 ; décorateurs à doubler sur chaque champ.
- Contrat écrit à la main (contract-first) — rejeté : deux sources de vérité pour un dev solo.
- Orval / hey-api (client avec code généré) — rejeté : plus de code généré à relire ;
  `openapi-fetch` ne génère que des types.

## Consequences
Le format du schéma de réponse vient de `z.toJSONSchema(…, { target: 'openapi-3.0' })`.
Une modification ou un retrait de route existante est un **changement de contrat** (track
`full`) ; ajouter une route pour la story elle-même n'en est pas un.
