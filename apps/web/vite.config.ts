import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// WEB_PORT et API_URL viennent de apps/web/.env.local (port propre à chaque sandbox de story).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    resolve: { tsconfigPaths: true },
    server: {
      port: Number(env.WEB_PORT ?? 5173),
      strictPort: true,
      proxy: { '/api': env.API_URL ?? 'http://localhost:3000' },
    },
    // Build de production servi sur le même port et le même proxy (E2E de la sandbox).
    preview: {
      port: Number(env.WEB_PORT ?? 5173),
      strictPort: true,
      proxy: { '/api': env.API_URL ?? 'http://localhost:3000' },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test-setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
    },
  }
})
