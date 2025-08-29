
import { test, expect } from "@playwright/test"; // ^1.52.0

test("test", async ({ page }) => {
  await page.goto("https://www.apple.com/");
  await page.locator("body").hover();
  await page.getByText("TV & Home").first().hover()
  await page.getByText("Apple TV Support").click()
  await page.screenshot({ path: "proof.png" });
});

// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://www.apple.com/');
//   await page.getByRole('link', { name: 'TV and Home' }).hover();
//   //await page.locator('a[aria-label="TV and Home"]').hover();
//   //await page.getByText('Apple TV Support').click();
//   //await page.getByLabel('Shop', { exact: true }).getByRole('link', { name: 'Mac' }).click();
// });

//import { test, expect } from '@playwright/test';

// test('open Store dropdown on hover', async ({ page }) => {
//   await page.goto('https://www.apple.com/');

//   // Target the <a> element for Store
//   const storeLink = page.locator('a.globalnav-submenu-trigger-link[aria-label="Store"]');
//   await storeLink.hover();
//   // Hover over it
//   //await storeLink.hover();
//   //await page.getByText('Mac').click();

//   // Wait for dropdown to appear (for example, the "Mac" link inside Store menu)
//   const macLink = page.getByRole('link', { name: 'Shop the Latest' });
//   await expect(macLink).toBeVisible();
// });

