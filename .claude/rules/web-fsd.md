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

Anchor: apps/web/src/pages/home/
