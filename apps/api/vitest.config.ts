import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: import.meta.dirname,
    include: ['src/**/*.spec.ts'],
    // .env.local (base de la sandbox) en local ; l'environnement du runner en CI.
    env: loadEnv('test', import.meta.dirname, ''),
  },
});
