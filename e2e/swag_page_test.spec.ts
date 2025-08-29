import { test, expect } from "@playwright/test"; // ^1.52.0

test("test", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/v1");
  await page.locator('[placeholder="Username"]').click()
  await page.locator('[placeholder="Username"]').fill("standard_user");
//   await page.getByText("TV & Home").first().hover()
//   await page.getByText("Apple TV Support").click()
//   await page.screenshot({ path: "proof.png" });
});