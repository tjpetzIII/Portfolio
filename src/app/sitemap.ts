import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

const sitePaths = ["/", "/travel"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = new Date();

  return sitePaths.map((path) => ({
    url: new URL(path, base).href,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
