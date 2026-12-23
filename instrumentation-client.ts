// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";
import { SENTRY_DSN, SENTRY_ENABLED, sentryDataCollection } from "./lib/sentry-options";

if (SENTRY_ENABLED) {
  Sentry.init({
    dsn: SENTRY_DSN,
    dataCollection: sentryDataCollection,
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
