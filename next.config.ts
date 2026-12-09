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

// Sentry's build wrapper uploads source maps, which only a build needs. In `next dev` it also changes how
// the server resolves error stack frames: Next then fetches them from its own dev server, and the e2e
// fixtures reject that request as one they don't know (the Shopify outage test).
const withSentry = (config: NextConfig): NextConfig =>
  process.env.NODE_ENV === "development" ? config : withSentryConfig(config, sentryBuildOptions);

const sentryBuildOptions: Parameters<typeof withSentryConfig>[1] = {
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

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",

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
}

export default withSentry(nextConfig)
