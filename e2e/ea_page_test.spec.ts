import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.ea.com/');  
  await page.getByRole('button',{name: "GAMES"}).hover()
  await page.getByRole('link', { name: 'Latest Games' }).click();
  //await page.getByLabel('Shop', { exact: true }).getByRole('link', { name: 'Mac' }).click();
});