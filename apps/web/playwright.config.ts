import { defineConfig, devices } from '@playwright/test'
import { loadEnv } from 'vite'

// Suite navigateur contre les builds de production de la SPA et de l'API (base de la sandbox).
// Ports lus dans les .env.local de la sandbox ; Playwright démarre les deux process.
const web = loadEnv('development', process.cwd(), '')
const apiPort = new URL(web.API_URL ?? 'http://localhost:3000').port || '3000'
const webPort = web.WEB_PORT ?? '5173'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${webPort}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: [
    {
      command: 'pnpm --filter api build && pnpm --filter api start:prod',
      url: `http://localhost:${apiPort}/api/health`,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: 'pnpm build && pnpm preview',
      url: `http://localhost:${webPort}`,
      reuseExistingServer: !process.env.CI,
    },
  ],
})
