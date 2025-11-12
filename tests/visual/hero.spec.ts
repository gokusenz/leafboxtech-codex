import { test, expect } from "@playwright/test";

test("hero renders with bilingual copy", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("section#home");
  await expect(hero).toBeVisible();
  await expect(hero).toHaveScreenshot("hero.png", { maxDiffPixels: 200 });
});
