# Proposed wording: telling visitors about analytics

**For David to review. This is proposed wording, not legal advice, and nothing on the site changes
until you paste it somewhere.** Whether the shop needs a notice about analytics is still open
([#98](https://github.com/denkoregroup/honeybees/pull/98)). The shop's privacy policy lives in Shopify
admin and is linked from the site footer, so any wording goes in by hand there.

## What the shop collects (only what the code and docs show)

- **Page views, once #98 deploys.** Vercel Web Analytics counts visits (page views only, no custom
  events). Web Analytics is already switched on for the project, so counting starts on that deploy.
- **Error reports.** Sentry gets error reports (errors only; tracing and session replay are off). The
  code switches off cookies, request headers, request bodies, URL query parameters, user info and
  local variables in those reports (`lib/sentry-options.ts`). Failed Shopify and cart calls are sent
  tagged with the operation and status only, and crashes of the root page layout are sent too. Not checked: what
  else Sentry's package attaches to an error (for example the page address or browser details);
  Sentry's own docs were not read.
- **Cart and checkout.** The cart lives at Shopify. Its id is kept in a "cart" cookie set by the site
  itself (httpOnly, 30 days) once someone uses the cart. Checkout is hosted by Shopify.
- **Contact form.** Name, email and message go out as an email through Resend. The code does not
  store them.
- The newsletter box does not collect anything yet (it returns "not live").

## What Vercel's own docs say and don't say

Quoted from Vercel's privacy page (see Sources):

- Recording is "anonymous, so you have insight into your data without it being tied to or associated
  with any individual, customer, or IP address." It works "without using any third-party cookies."
- Each data point stores: event timestamp, URL, dynamic path, referrer, query params (filtered),
  geolocation (their example is "US, California, San Francisco"), device OS and version, browser and
  version, device type, and the script version.
- "end users are identified by a hash created from the incoming request." "The lifespan of a visitor
  session is not stored permanently, it is automatically discarded after 24 hours."
- It is "designed to align with leading data protection authority guidance", and "no personal
  identifiers that track and cross-check end users' data across different applications or websites,
  are collected."

Not said: it does not mention GDPR, CCPA, cookie banners or consent, and does not say whether
anything is stored on the visitor's device by first parties. So these docs alone don't answer "do we
need a notice?" Page addresses here are product and collection handles; the cart key is in a cookie,
not the URL.

## Wording options (edit the [brackets])

**A. One line for the footer**

> We count page views with Vercel Web Analytics, which records visits anonymously, without third-party
> cookies, and not tied to any individual or IP address.

**B. Paragraph for the Shopify Privacy policy**

> **Visitor statistics.** To see how many people visit our shop, we use Vercel Web Analytics. Vercel
> says it records visits anonymously, without it being tied to any individual, customer, or IP
> address, and without third-party cookies. For each page view it stores the time, page address,
> where the visitor came from, an approximate location, and the device, browser and operating system
> type. Vercel says visitors are identified by a hash created from the request, and that the visitor
> session is discarded after 24 hours. We use this only to count visits.
>
> **Error reports.** If something breaks on the site, it may send an error report to Sentry so we can
> fix it. The site is set up to leave cookies, request headers, submitted form contents and URL
> query parameters out of these reports.
>
> **Cart and contact form.** Our cart uses a cookie that keeps your cart for up to 30 days. If you
> use our contact form, your name, email and message are emailed to us through Resend. [Checkout is
> handled by Shopify: confirm how you want to describe that.]

**C. Short FAQ answer** ("Do you track me?")

> We count page views with Vercel Web Analytics, which records visits anonymously and doesn't use
> third-party cookies. Our shopping cart uses a cookie to remember your cart. Details are in our
> Privacy policy.

Avoid adding claims such as "we use no cookies" (the cart cookie exists), "we don't collect IP
addresses" or "GDPR compliant": the sources don't support them.

## Open questions for David

1. **Plan and limit.** Which Vercel plan is the `denkoregroup` team on? Per Vercel's limits page,
   Hobby includes 50,000 events a month with a 1-month reporting window, and at the limit collection
   continues 3 days then pauses 7 days. Pro includes none and costs $0.03 per 1K events (12-month
   window); Enterprise is custom (24 months). I did not check your plan.
2. **Review.** Should someone qualified review the policy before it goes live? This file does not
   say whether any law requires a notice here.
3. **Sarah.** Does she want her own wording for her shop?
4. **Where.** Shopify Privacy policy (your step in Shopify admin), the footer, the FAQ, or a
   combination?
5. **URLs.** Vercel offers a `beforeSend` function to strip sensitive data from URLs. #98 doesn't use
   it; the URLs here are product and collection handles, so is that fine?

## Sources

Read on Dec 25, 2026:

- https://vercel.com/docs/analytics/privacy-policy (page last updated 2026-10-29)
- https://vercel.com/docs/analytics/limits-and-pricing (page last updated 2026-08-25)
- The code: `lib/sentry-options.ts`, `lib/storefront/report.ts`, `app/actions/cart.ts`,
  `app/api/contact/route.ts`, `app/api/newsletter/route.ts`; PRs [#94](https://github.com/denkoregroup/honeybees/pull/94),
  [#96](https://github.com/denkoregroup/honeybees/pull/96) and [#98](https://github.com/denkoregroup/honeybees/pull/98).
