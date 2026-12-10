import { test, expect } from '@playwright/test';

test('le site charge et affiche le titre', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('testent');
});

test('le terminal termine sur Quality Gate réussi', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#term')).toContainText('Quality Gate : réussi', { timeout: 8000 });
});

test('les 5 projets sont affichés', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.proj')).toHaveCount(5);
});

test('mobile 375px : pas de défilement horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});

test('le formulaire recruteur envoie les données au webhook', async ({ page }) => {
  await page.route('**/webhook/recruteur', r => r.fulfill({ json: { ok: true } }));
  await page.goto('/');
  await page.evaluate(() => { (window as any).HOOK_CONTACT = '/webhook/recruteur'; });
  await page.fill('#nm', 'Test'); await page.fill('#em', 'a@b.com'); await page.fill('#ms', 'Bonjour');
  await page.click('#mf button');
  await expect(page.locator('#st')).toBeVisible();
});
