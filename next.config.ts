import type { NextConfig } from "next";

// The e2e tests answer the server's Shopify requests through Next's experimental test proxy
// (docs/TESTING.md). With it on, an incoming request can redirect the server's outgoing fetches, so it
// needs both the variable only playwright.config.ts sets and the dev server: builds and deployments run
// with NODE_ENV=production.
const testProxy = process.env.NODE_ENV === "development" && process.env.E2E_TEST_PROXY === "1";

const nextConfig: NextConfig = {
  ...(testProxy && { experimental: { testProxy: true } }),
  images: {
    // Product photos come from Shopify's CDN. Next's image optimizer answers 400 for any host not listed
    // here, so this is the only place images are allowed from. `search` is left out on purpose: Shopify
    // image URLs end in `?v=<version>`, and `search: ""` would reject them.
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com", pathname: "/s/files/**" }],
  },
};

export default nextConfig;
