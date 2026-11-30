# ADR 001 — Front et API séparés, dans un monorepo pnpm

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Application web mobile-first, développeur solo, budget minimal, 17 features dont paiement,
temps réel et rappels push (PRD). Le porteur a fixé ses choix dans `docs/choix.md` : une
SPA et une API distinctes, liées par un contrat exécutable, pour la localité et des
frontières vérifiables par un outil.

## Decision
Deux applications dans un monorepo pnpm (workspaces, sans orchestrateur de tâches) :
`apps/api` (NestJS), `apps/web` (SPA React Router), et `packages/api-client` (client généré
depuis le contrat OpenAPI, ADR 003). Un seul dépôt, une seule base PostgreSQL, un seul
déploiement par application.

## Considered options
- Monolithe full-stack (React Router en mode framework) — rejeté par le porteur : la
  séparation front / API garde la même base unique côté API et rend le contrat explicite.
- Microservices — rejeté : échelle sans rapport (groupes de 3 à 10 personnes), sagas au lieu
  de transactions, contrats et sandboxes multipliés, incompatible avec un dev solo.
- Turborepo / Nx — rejeté : `pnpm -r` suffit pour trois paquets ; un outil de plus à apprendre
  et à configurer sans gain mesurable.

## Consequences
Une story qui touche l'interface et l'API modifie le contrat dans le même commit
(`pnpm contract`). Deux process par sandbox de story (API et SPA), avec deux ports dérivés
du numéro de story.
