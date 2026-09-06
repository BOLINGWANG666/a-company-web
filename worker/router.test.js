import { afterEach, describe, expect, it, vi } from "vitest";
import router from "./router.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Cloudflare edge router", () => {
  it("redirects HTTP to the canonical HTTPS URL", async () => {
    const response = await router.fetch(new Request("http://gradequartzsand.com/products?grade=hp"));

    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(
      "https://gradequartzsand.com/products?grade=hp"
    );
  });

  it("redirects www to the apex while preserving path and query", async () => {
    const response = await router.fetch(
      new Request("https://www.gradequartzsand.com/contact?source=search")
    );

    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(
      "https://gradequartzsand.com/contact?source=search"
    );
  });

  it("streams Pages responses and removes noindex on the canonical domain", async () => {
    const upstream = new Response("new website", {
      headers: {
        "Content-Security-Policy": "default-src 'self'",
        "X-Robots-Tag": "noindex, nofollow"
      }
    });
    const fetchMock = vi.fn().mockResolvedValue(upstream);
    vi.stubGlobal("fetch", fetchMock);

    const response = await router.fetch(new Request("https://gradequartzsand.com/about"));
    const upstreamRequest = fetchMock.mock.calls[0][0];

    expect(upstreamRequest.url).toBe("https://a-company-web.pages.dev/about");
    expect(response.headers.get("content-security-policy")).toBe("default-src 'self'");
    expect(response.headers.has("x-robots-tag")).toBe(false);
    expect(await response.text()).toBe("new website");
  });

  it("keeps Worker preview URLs out of search indexes", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("preview")));

    const response = await router.fetch(
      new Request("https://gradequartzsand-router.example.workers.dev/")
    );

    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });
});
