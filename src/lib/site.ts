import { profile } from "@/lib/data";

/**
 * Absolute base URL for metadata (Open Graph image URLs, canonical links).
 * Uses NEXT_PUBLIC_SITE_URL when set (e.g. once a custom domain exists),
 * otherwise Vercel's production domain, otherwise localhost for local dev.
 */
export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return new URL(`https://${vercelProd}`);

  return new URL(`http://localhost:${process.env.PORT ?? 3000}`);
}

export const siteName = profile.name;
export const siteTitle = `${profile.name} · ${profile.title}`;
export const siteDescription = profile.bio;

// Google-style colored letters cycling through blue, red, yellow, green.
// Shared by the Hero name, the share image and the favicon.
export const GOOGLE_COLORS = ["#3366cc", "#cc0000", "#ffaa00", "#3366cc", "#009900", "#cc0000"];
