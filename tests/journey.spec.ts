import { expect, test } from '@playwright/test';

test('GCC journey links to current programs', async ({ page }) => {
  await page.route('https://gcc-test.supabase.co/**', route => route.abort());
  for (const [label, path] of [['GrowthCamp', '/learn'], ['GrowthX', '/apply/growthwork']]) {
    await page.goto('/');
    const journey = page.getByRole('region', { name: 'Kenapa GCC?' });
    await expect(journey.locator('h3')).toHaveText(['Belajar', 'Growth Work', 'Badge', 'Peluang Kerja']);
    await journey.getByRole('link', { name: 'Jelajahi ' + label }).click();
    await expect(page).toHaveURL(path);
  }
});
