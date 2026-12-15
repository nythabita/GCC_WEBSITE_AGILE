import { expect, test } from '@playwright/test';

test('privacy is public and Google requires consent by click or Enter', async ({ page }) => {
  const requests: string[] = [];
  await page.route('https://gcc-test.supabase.co/**', route => {
    requests.push(route.request().url());
    return route.abort();
  });
  await page.goto('/login');
  const consent = page.getByRole('checkbox');
  const submit = page.getByRole('button', { name: 'Lanjutkan dengan Google' });
  await expect(consent).not.toBeChecked();
  await submit.click();
  await expect(page.getByRole('alert')).toContainText('Silakan setujui');
  await consent.check();
  await consent.uncheck();
  await submit.press('Enter');
  await expect(consent).toBeFocused();
  await expect(page.getByRole('alert')).toContainText('Silakan setujui');
  await consent.check();
  const popup = page.waitForEvent('popup');
  await page.getByRole('link', { name: /Kebijakan Privasi/ }).click();
  const policy = await popup;
  await expect(policy.getByRole('heading', { name: 'Kebijakan Privasi', exact: true })).toBeVisible();
  await policy.close();
  await expect(consent).toBeChecked();
  expect(requests.filter(url => url.includes('/authorize'))).toHaveLength(0);
  await page.goto('/');
  await page.locator('footer').getByText('Kebijakan Privasi').click();
  await expect(page).toHaveURL('/privacy-policy');
});
