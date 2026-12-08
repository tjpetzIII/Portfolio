import { test, expect } from "@playwright/test";

test.describe("Shared layout", () => {
  for (const path of ["/", "/travel"]) {
    test(`${path} renders the footer once`, async ({ page }) => {
      await page.goto(path);
      const footer = page.getByRole("contentinfo");
      await expect(footer).toHaveCount(1);
      await expect(footer).toHaveText("Built with Next.js & Tailwind CSS");
    });
  }
});
