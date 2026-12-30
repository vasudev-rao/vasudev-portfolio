import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });

describe("preview deployments are not indexed", () => {
  it("production and local builds are indexable and expose the sitemap", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    const robots = (await import("@/app/robots")).default();
    expect(JSON.stringify(robots)).toContain("sitemap.xml");
    expect(JSON.stringify(robots)).not.toContain("disallow");
  });
  it("preview deployments disallow everything and publish no sitemap", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    const robots = (await import("@/app/robots")).default();
    expect(robots.rules).toEqual([{ userAgent: "*", disallow: "/" }]);
    expect(robots.sitemap).toBeUndefined();
  });
});
