import { test, expect } from "@playwright/test";

test.describe("Site metadata", () => {
  test("homepage has title, description and share card", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Thomas Petz · Software Engineer");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Thomas Petz · Software Engineer",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/opengraph-image/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", /\/icon\.svg/);
  });

  test("travel page has its own title and a share image", async ({ page }) => {
    await page.goto("/travel");
    await expect(page).toHaveTitle("Travel · Thomas Petz");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/opengraph-image/);
  });

  test("share image is served as a PNG", async ({ request }) => {
    const response = await request.get("/opengraph-image");
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/png");
  });
});
