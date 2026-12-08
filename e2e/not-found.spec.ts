import { test, expect } from "@playwright/test";

test.describe("404 page", () => {
  test("unknown routes return 404 with the custom page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle(/Page not found/);
    await expect(page.getByRole("heading", { level: 1, name: /this page doesn't exist/i })).toBeVisible();
    await expect(page.getByRole("navigation")).toBeVisible();
  });

  test("links back home and to the travel page", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await expect(page.getByRole("link", { name: /back to home/i })).toHaveAttribute("href", "/");
    await page.getByRole("link", { name: /traveled/i }).click();
    await expect(page).toHaveURL(/\/travel$/);
  });
});
