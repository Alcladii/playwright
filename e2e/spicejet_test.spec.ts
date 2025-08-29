import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.spicejet.com/');
  
  await page.getByText('Add-ons').first().hover()
  await page.getByText('Taxi').first().click();
  //await page.getByLabel('Shop', { exact: true }).getByRole('link', { name: 'Mac' }).click();
});