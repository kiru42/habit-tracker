import { defineConfig } from 'vitest/config'

// Point d'entrée unique : `pnpm test` (tout) et `pnpm exec vitest run <fichiers>` (ciblé,
// chemins depuis la racine du dépôt). Chaque app garde sa propre configuration.
export default defineConfig({
  test: {
    projects: ['apps/api', 'apps/web'],
  },
})
