import { defineConfig, devices } from "@playwright/test";

// Set BASE_URL to test a deployed site (e.g. a Vercel preview) instead of
// starting the local dev server.
const baseURL = process.env.BASE_URL || "http://localhost:3000";
const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

// Written by e2e/global-setup.ts: holds the Vercel bypass cookie for protected deploys.
export const BYPASS_STATE_PATH = "e2e/.auth/vercel-bypass.json";
const useBypassCookie = Boolean(process.env.BASE_URL && bypassSecret);

export default defineConfig({
  testDir: "./e2e",
  globalSetup: "./e2e/global-setup.ts",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    // Lets requests through Vercel Deployment Protection on preview deploys.
    // A cookie (not a header) so it never reaches third-party origins; see global-setup.ts.
    storageState: useBypassCookie ? BYPASS_STATE_PATH : undefined,
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run dev",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 60000,
      },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
