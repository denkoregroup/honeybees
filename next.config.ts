import { withSentryConfig } from "@sentry/nextjs/config";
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

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/sourcemaps/uploading/bundler-plugin-options/

  org: "denkoregroup",

  project: "sentry-aquamarine-flask",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // No ad-blocker tunnel. Left unset, the SDK still adds a public /sentry-tunnel route on Vercel builds,
  // so it is switched off outright (lib/__tests__/sentry-tunnel.test.ts).
  tunnelRoute: false,

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
