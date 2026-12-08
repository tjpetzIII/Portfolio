import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

const pages = ["/", "/travel", "/this-page-does-not-exist"];
const themes = ["light", "dark"] as const;

test.describe("Accessibility", () => {
  for (const theme of themes) {
    for (const path of pages) {
      test(`${path} has no axe violations in ${theme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(path);
        await page.waitForLoadState("networkidle");

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
          .analyze();

        const summary = results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.slice(0, 5).map((n) => `${n.target.join(" ")} :: ${n.failureSummary?.split("\n")[1] ?? ""}`),
        }));
        expect(summary).toEqual([]);
      });
    }
  }
});

test.describe("Keyboard", () => {
  test("mobile menu opens, closes on Escape and returns focus", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Toggle menu" });

    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#mobile-menu")).toBeVisible();

    await page.keyboard.press("Tab");
    await expect(page.locator("#mobile-menu").getByRole("link").first()).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
    await expect(toggle).toBeFocused();
  });

  test("the travel map countries are not tab stops", async ({ page }) => {
    await page.goto("/travel");
    // Country shapes come from a CDN fetch, which can be slow in CI.
    await expect(page.locator("path.rsm-geography").first()).toBeAttached({ timeout: 20_000 });
    expect(await page.locator('path.rsm-geography[tabindex="0"]').count()).toBe(0);
  });
});
