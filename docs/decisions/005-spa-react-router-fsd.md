# ADR 005 — SPA Vite + React Router 8 en mode data, structurée en Feature-Sliced Design

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Le porteur a choisi une SPA en FSD, dont les frontières sont vérifiables par Steiger
(`docs/choix.md`). L'association FSD + React Router restait à valider.

## Decision
- Vite (`create-vite`, template `react-ts`) + React Router 8 en **mode data** :
  `createBrowserRouter` déclaré dans `src/app/router.tsx`, loaders par page.
- Couches FSD strictement descendantes `app → pages → widgets → features → entities → shared`,
  API publique par slice (`index.ts`), alias `@/` vers `src/`.
- Steiger + `@feature-sliced/steiger-plugin` (`recommended`) dans `pnpm lint`.
- Appels réseau uniquement par `@/shared/api` (client généré, ADR 003), même origine `/api`.

## Considered options
- Mode framework de React Router (routes en fichiers `app/routes/`, `ssr: false`) — rejeté :
  le routage par fichiers impose une arborescence qui contredit les couches FSD.
- Mode déclaratif (`<BrowserRouter>`) — rejeté : pas de loaders ni d'actions, le chargement
  de données serait réinventé dans chaque page.
- Next.js — rejeté : serveur Node à héberger pour le front, sans besoin de SSR.

## Consequences
Les couches `widgets`, `features`, `entities` n'existent pas encore : elles naissent avec
les stories. Une route s'ajoute dans `src/app/router.tsx` et pointe vers la slice de page.
