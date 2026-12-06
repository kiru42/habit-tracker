import { expect, test } from '@playwright/test';

// Démo demo/crud-design : créer, lire, modifier, supprimer une habit depuis la racine.
test('CRUD d’une habit depuis la racine', async ({ page }) => {
  const name = `Lire ${Date.now()}`;
  const renamed = `${name} au calme`;

  await page.goto('/habits/nouvelle');
  await page.getByLabel('Nom').fill(name);
  await page.getByRole('button', { name: 'Créer l’habit' }).click();
  await expect(page).toHaveURL('/');
  await page.getByRole('link', { name: `Voir ${name}` }).click();
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();

  await page.getByRole('link', { name: 'Modifier' }).click();
  await page.getByLabel('Nom').fill(renamed);
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: renamed }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Supprimer l’habit' }).click();
  await page.getByRole('button', { name: 'Supprimer', exact: true }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('link', { name: `Voir ${renamed}` })).toHaveCount(0);
});
