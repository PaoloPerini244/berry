import { expect, test } from '@playwright/test';

test('la caja abre sin errores y cambia a modo noche', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('/');
  await expect(page).toHaveURL(/\/caja$/);
  await expect(page.getByRole('link', { name: 'Berry' })).toBeVisible();

  await page.getByLabel('Modo noche').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(errors).toEqual([]);
});

test('el panel muestra el menú lateral', async ({ page }) => {
  await page.goto('/panel');
  await expect(page.getByRole('menuitem', { name: 'Inicio' })).toBeVisible();
});

test('la API responde con D1', async ({ request }) => {
  const res = await request.get('/api/v1/health');
  expect(res.ok()).toBe(true);
  expect(await res.json()).toMatchObject({ ok: true, db: { ok: true } });
});
