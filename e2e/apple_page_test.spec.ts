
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
//   await page.getByText('Apple TV Support').click();
// });


