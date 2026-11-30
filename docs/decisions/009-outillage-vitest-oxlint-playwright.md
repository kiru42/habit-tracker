# ADR 009 — Outillage : Vitest, oxlint, Playwright

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Il faut un runner de tests, un linter et un outil E2E. Les générateurs officiels (`nest new`
de NestJS 12, `create-vite`) posent Vitest et oxlint.

## Decision
- **Vitest** dans les deux applications : `*.spec.ts` (API), `*.test.ts(x)` + Testing Library
  + jsdom (web).
- **oxlint** (avec `--type-aware` côté API) + dependency-cruiser (API) + Steiger (web), tous
  dans `pnpm lint`, lui-même appelé par `pnpm typecheck`.
- **Playwright** (Chromium, profil mobile Pixel 7) pour la suite navigateur, contre les
  builds de production de la SPA et de l'API.
- Prettier côté API, tel que posé par le générateur.

## Considered options
- Jest + ESLint (recommandé avant de voir le générateur NestJS 12) — rejeté : imposerait
  CommonJS côté API (`--type cjs`) et deux runners différents.
- Cypress — rejeté : Playwright gère nativement plusieurs serveurs web et l'émulation mobile.

## Consequences
Un seul runner à connaître. Le format du code diffère légèrement entre les apps (point-virgule
côté API, sans côté web) : chaque app garde le style de son générateur.
