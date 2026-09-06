import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

describe("crawl configuration", () => {
  it("publishes the canonical sitemap from robots.txt", async () => {
    const robots = await readFile("public/robots.txt", "utf8");
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap: https://gradequartzsand.com/sitemap.xml");
  });

  it("contains only production-domain URLs in the sitemap", async () => {
    const sitemap = await readFile("public/sitemap.xml", "utf8");
    expect(sitemap).toContain("https://gradequartzsand.com/products");
    expect(sitemap).not.toContain("workers.dev");
    expect(sitemap.match(/<url>/g)).toHaveLength(6);
  });

  it("ships a restrictive script policy and anti-framing headers", async () => {
    const headers = await readFile("public/_headers", "utf8");
    expect(headers).toContain("script-src 'self'");
    expect(headers).toContain("frame-ancestors 'none'");
    expect(headers).toContain("X-Content-Type-Options: nosniff");
    expect(headers).toContain("X-Frame-Options: DENY");
  });
});
