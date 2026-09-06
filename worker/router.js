const CANONICAL_HOST = "gradequartzsand.com";
const PAGES_HOST = "a-company-web.pages.dev";

function canonicalUrl(url) {
  const destination = new URL(url);
  destination.protocol = "https:";
  destination.hostname = CANONICAL_HOST;
  destination.port = "";
  return destination;
}

export default {
  async fetch(request) {
    const incoming = new URL(request.url);

    if (incoming.protocol !== "https:" || incoming.hostname === `www.${CANONICAL_HOST}`) {
      return Response.redirect(canonicalUrl(incoming), 301);
    }

    const upstreamUrl = new URL(incoming);
    upstreamUrl.protocol = "https:";
    upstreamUrl.hostname = PAGES_HOST;
    upstreamUrl.port = "";

    const upstreamResponse = await fetch(new Request(upstreamUrl, request));
    const headers = new Headers(upstreamResponse.headers);

    if (incoming.hostname.endsWith(".workers.dev")) {
      headers.set("X-Robots-Tag", "noindex, nofollow");
    } else {
      headers.delete("X-Robots-Tag");
    }

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers
    });
  }
};
