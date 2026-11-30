# ADR 010 — TypeScript 6 pour l'API et le client généré, TypeScript 7 pour la SPA

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
TypeScript 7.0 (compilateur natif) n'expose plus l'API du compilateur utilisée par
`openapi-typescript` et par dependency-cruiser. Vérifié : `openapi-typescript` plante
(`ts.factory` indéfini) ; dependency-cruiser déclare `typescript@7.0` non supporté.

## Decision
- `apps/api` et `packages/api-client` : TypeScript 6 (version posée par `nest new`).
- `apps/web` : TypeScript 7 (posé par `create-vite`), sans outil dépendant de l'API du
  compilateur.
- `pnpm.packageExtensions` donne `typescript` comme pair à dependency-cruiser, pour qu'il
  prenne la version de l'API.

## Considered options
- TypeScript 6 partout — rejeté : la SPA n'en a pas besoin et perdrait la vitesse du
  compilateur natif.
- TypeScript 7 partout — rejeté : casse la génération du client et l'analyse des frontières.

## Consequences
À revoir quand `openapi-typescript` et dependency-cruiser supportent TypeScript ≥ 7.1 :
nouvel ADR remplaçant celui-ci.
