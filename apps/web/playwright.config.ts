import { defineConfig, devices } from '@playwright/test';
import { loadEnv } from 'vite';
import { readWebEnv } from './web-env.ts';

// Suite navigateur contre les builds de production de la SPA et de l'API (base de la sandbox).
// Ports lus dans apps/web/.env.local de la sandbox et validés (web-env.ts) ; Playwright démarre les deux process.
const web = readWebEnv(loadEnv('development', process.cwd(), ''));
const apiUrl = new URL(web.API_URL);
const webPort = web.WEB_PORT;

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
  projects: [{ name: 'chromium', use: { ...devices['Pixel 7'] } }],
  webServer: [
    {
      command: 'pnpm --filter api build && pnpm --filter api start:prod',
      url: new URL('/api/health', apiUrl).href,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: 'pnpm build && pnpm preview',
      url: `http://localhost:${webPort}`,
      reuseExistingServer: !process.env.CI,
    },
  ],
});
