import { expect, test } from '@playwright/test';

// Fumée de la fondation : la SPA charge et joint l'API (proxy /api → Nest → PostgreSQL).
test('la page d’accueil affiche une API disponible', async ({ page }) => {
  const health = page.waitForResponse(
    (r) => new URL(r.url()).pathname === '/api/health',
  );
  await page.goto('/');
  expect((await health).status()).toBe(200);
  await expect(
    page.getByRole('heading', { name: 'habit-tracker' }),
  ).toBeVisible();
  await expect(page.getByText('API : ok')).toBeVisible();
});
