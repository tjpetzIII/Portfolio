import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("sitemap", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv, NEXT_PUBLIC_SITE_URL: "https://example.com" };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("lists the home and travel pages with absolute URLs", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://example.com/",
      "https://example.com/travel",
    ]);
  });
});

describe("robots", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv, NEXT_PUBLIC_SITE_URL: "https://example.com" };
    delete process.env.VERCEL_ENV;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("allows crawling and points to the sitemap in production", () => {
    process.env.VERCEL_ENV = "production";
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://example.com/sitemap.xml",
    });
  });

  it("allows crawling outside Vercel (local builds)", () => {
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });

  it("blocks crawling on preview deployments", () => {
    process.env.VERCEL_ENV = "preview";
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});
