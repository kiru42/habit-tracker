import { expect, test } from '@playwright/test';

// Fumée : la SPA charge et joint l'API (proxy /api → Nest → PostgreSQL).
// Démo demo/crud-design : la racine affiche la liste des habits, lue depuis l'API.
test('la page d’accueil affiche la liste des habits lue depuis l’API', async ({
  page,
}) => {
  const habits = page.waitForResponse(
    (r) => new URL(r.url()).pathname === '/api/habits',
  );
  await page.goto('/');
  expect((await habits).status()).toBe(200);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Mes habits' }),
  ).toBeVisible();
});
