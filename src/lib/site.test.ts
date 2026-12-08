import { profile } from "@/lib/data";
import {
  getSiteUrl,
  pageMetadata,
  siteDescription,
  siteName,
  siteTitle,
} from "@/lib/site";

describe("getSiteUrl", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    delete process.env.PORT;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("prefers NEXT_PUBLIC_SITE_URL when set", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://thomaspetz.com";
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "portfolio.vercel.app";
    expect(getSiteUrl().href).toBe("https://thomaspetz.com/");
  });

  it("falls back to the Vercel production domain over https", () => {
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "portfolio.vercel.app";
    expect(getSiteUrl().href).toBe("https://portfolio.vercel.app/");
  });

  it("falls back to localhost on the configured port", () => {
    process.env.PORT = "4000";
    expect(getSiteUrl().href).toBe("http://localhost:4000/");
  });

  it("defaults to localhost:3000", () => {
    expect(getSiteUrl().href).toBe("http://localhost:3000/");
  });
});

describe("site metadata", () => {
  it("builds the title from the profile name and title", () => {
    expect(siteTitle).toBe(`${profile.name} · ${profile.title}`);
  });

  it("uses the profile bio as the description", () => {
    expect(siteDescription).toBe(profile.bio);
  });

  describe("pageMetadata", () => {
    it("returns matching page and social metadata", () => {
      const metadata = pageMetadata({
        title: "Travel",
        description: "Places I've explored around the world.",
        path: "/travel",
      });

      expect(metadata).toEqual({
        title: "Travel",
        description: "Places I've explored around the world.",
        openGraph: {
          type: "website",
          siteName,
          title: `Travel · ${siteName}`,
          description: "Places I've explored around the world.",
          url: "/travel",
          locale: "en_US",
        },
        twitter: {
          card: "summary_large_image",
          title: `Travel · ${siteName}`,
          description: "Places I've explored around the world.",
        },
      });
    });
  });
});
