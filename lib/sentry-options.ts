import type * as Sentry from "@sentry/nextjs"

/**
 * Sentry is for catching failures, not for watching visitors. The cart cookie, the contact form and the
 * request headers carry customer details, so every category that could hold them is off, and nothing is
 * allowed back in by name. (Sentry's setup wizard writes deny-lists, which still send everything not listed.)
 * The DSN only lets a client send events to our project; it can't read anything.
 */
export const SENTRY_DSN =
  "https://8a2844f6f7c6d8af721f8bdddb26a53a@o4512569893847040.ingest.us.sentry.io/4512569895223296"

export const sentryDataCollection: NonNullable<NonNullable<Parameters<typeof Sentry.init>[0]>["dataCollection"]> = {
  userInfo: false,
  cookies: false,
  httpHeaders: false,
  httpBodies: [],
  urlQueryParams: false,
  stackFrameVariables: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
}

/**
 * Only production builds (the live site and Vercel previews) send events. `next dev` runs on
 * David's laptop and in the e2e tests, where deliberate failures would otherwise fill the free
 * 5,000-events-a-month quota, and the e2e fixtures reject any request they don't know.
 */
export const sentryEnabled = process.env.NODE_ENV === "production"
