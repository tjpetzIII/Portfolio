import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { request } from "@playwright/test";
import { BYPASS_STATE_PATH } from "../playwright.config";

// Vercel Deployment Protection: trade the automation bypass secret for a bypass
// cookie once, then reuse it via storageState.
//
// Sending the secret as extraHTTPHeaders on every request leaks the custom header
// onto cross-origin browser requests too (e.g. the travel map's topojson fetch from
// cdn.jsdelivr.net). That forces a CORS preflight the CDN rejects, so the map never
// loaded in CI. A cookie is only sent to the deployment's own origin.
export default async function globalSetup() {
  const baseURL = process.env.BASE_URL;
  const secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (!baseURL || !secret) return;

  const context = await request.newContext({
    baseURL,
    extraHTTPHeaders: {
      "x-vercel-protection-bypass": secret,
      "x-vercel-set-bypass-cookie": "true",
    },
  });
  const response = await context.get("/");
  if (!response.ok()) {
    throw new Error(`Vercel bypass request to ${baseURL} failed with HTTP ${response.status()}`);
  }
  await mkdir(dirname(BYPASS_STATE_PATH), { recursive: true });
  await context.storageState({ path: BYPASS_STATE_PATH });
  await context.dispose();
}
