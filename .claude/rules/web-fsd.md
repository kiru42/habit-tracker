---
paths:
  - "**/apps/web/src/**"
---
# Web — Feature-Sliced Design

- Couches strictement descendantes : `app → pages → widgets → features → entities → shared`. Une couche n'importe que les couches en dessous ; deux slices d'une même couche ne s'importent jamais (Steiger bloque).
- Slice = `src/<couche>/<slice>/` avec segments `ui/`, `api/`, `model/`, `lib/` selon besoin, et un `index.ts` : seule entrée importable, via l'alias `@/<couche>/<slice>`.
- Routes déclarées dans `src/app/router.tsx` (mode data) : `{ path, Component, loader }` pointant vers l'`index.ts` d'une page. Le loader vit dans `pages/<page>/api/`.
- Réseau : uniquement `api` de `@/shared/api` (client typé généré). Jamais de `fetch` ni d'URL d'API écrite à la main ; une route absente du contrat est à ajouter côté API d'abord.
- Composants en PascalCase dans des fichiers kebab-case (`home-page.tsx`). Styles et composants visuels : ceux du design system, jamais inventés.
- Tests : `*.test.tsx` à côté du composant, Testing Library, rendu dans `createMemoryRouter` avec un loader fourni par le test ; le parcours complet relève de `apps/web/e2e/` (Playwright).
- Helpers : dans le segment `lib/` de la slice ; déplacé dans `shared/lib/<sujet>/` seulement lorsqu'une 2e slice en a besoin.
- Formulaires : validés par un schéma Zod dans le segment `model/` de la slice. Zod n'est pas encore une dépendance du web : la première story avec un formulaire l'ajoute (`pnpm --filter web add zod`), en track `full`.
- Erreurs : un loader lit `{ data, error }` renvoyé par le client. Erreur attendue (404, 409, validation…) → état de la page renvoyé par le loader ; imprévue → `throw`, rattrapée par l'`ErrorBoundary` de la route.

Anchor: apps/web/src/pages/home/
