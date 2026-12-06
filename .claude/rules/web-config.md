---
paths:
  - "**/apps/web/vite.config.ts"
  - "**/apps/web/playwright.config.ts"
  - "**/apps/web/.env.example"
---
# Web config — environnement validé

- La SPA ne lit aucune variable d'environnement : l'API est sur la même origine (`/api`). Seule exception : une valeur publique préfixée `VITE_` (clé VAPID en s18). Jamais un secret côté web.
- L'outillage (`vite.config.ts`, `playwright.config.ts`) lit ses variables par `loadEnv` de Vite puis les valide par le schéma Zod commun (`web-env.ts`) : une variable absente ou invalide fait échouer `pnpm dev`, `preview` et `pnpm e2e` au démarrage ; ni le build ni les tests unitaires n'en dépendent.
- Toute variable lue est déclarée dans `apps/web/.env.example` avec une valeur locale d'exemple.

Anchor: apps/web/vite.config.ts
