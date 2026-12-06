import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { readWebEnv } from './web-env.ts';

// WEB_PORT et API_URL viennent de apps/web/.env.local (port propre à chaque sandbox de story).
// Validés seulement pour `vite` dev et `vite preview` : ni le build ni Vitest n'en dépendent.
export default defineConfig(({ command, mode }) => {
  const serving = command === 'serve' && !process.env.VITEST;
  const env = serving
    ? readWebEnv(loadEnv(mode, process.cwd(), ''))
    : undefined;
  const server = env && {
    port: env.WEB_PORT,
    strictPort: true,
    proxy: { '/api': env.API_URL },
  };
  return {
    plugins: [react(), tailwindcss()],
    resolve: { tsconfigPaths: true },
    server,
    // Build de production servi sur le même port et le même proxy (E2E de la sandbox).
    preview: server,
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test-setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
    },
  };
});
