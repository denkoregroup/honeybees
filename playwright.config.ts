import { defineConfig, devices } from "@playwright/test"
import { STORE_DOMAIN } from "./e2e/fixtures/storefront"

// Not 3000, so the tests never talk to a dev server you already have running (it may use the real store).
const PORT = 3100

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // `next dev` compiles each route on its first visit.
  timeout: 90_000,
  expect: { timeout: 20_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `pnpm exec next dev --port ${PORT}`,
    // A static file: a page request here would not go through the test proxy.
    url: `http://localhost:${PORT}/images/logo.png`,
    reuseExistingServer: false,
    timeout: 120_000,
    // Process variables win over .env files, so these replace anything in a local .env.local.
    env: {
      E2E_TEST_PROXY: "1",
      SHOPIFY_STORE_DOMAIN: STORE_DOMAIN,
      SHOPIFY_STOREFRONT_ACCESS_TOKEN: "fake-e2e-token",
      SHOPIFY_STOREFRONT_TOKEN_TYPE: "private",
      SHOPIFY_STOREFRONT_API_VERSION: "",
      RESEND_API_KEY: "",
      CONTACT_EMAIL: "",
      NEXT_TELEMETRY_DISABLED: "1",
      // Keeps Sentry from starting (lib/sentry-options.ts).
      NEXT_PUBLIC_E2E: "1",
    },
  },
})
