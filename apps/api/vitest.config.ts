import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import { assertLocalDatabaseUrl } from './src/common/local-database.js';

// .env.local (base de la sandbox) en local ; l'environnement du runner en CI.
// Une variable déjà présente dans l'environnement l'emporte sur .env.local.
const env = loadEnv('test', import.meta.dirname, '');
// Aucun test ne vise une base non locale : refus avant toute connexion.
if (env.DATABASE_URL !== undefined) assertLocalDatabaseUrl(env.DATABASE_URL);

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: import.meta.dirname,
    include: ['src/**/*.spec.ts'],
    env,
  },
});
