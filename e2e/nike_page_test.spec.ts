import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.nike.com/');  
  await page.getByTestId('desktop-menu-container').getByRole('link', { name: 'New' }).hover()
  await page.getByRole('menuitem', { name: 'Shop Back to School' }).click();
  //await page.getByLabel('Shop', { exact: true }).getByRole('link', { name: 'Mac' }).click();
});