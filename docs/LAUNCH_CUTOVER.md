# Launch cutover checklist

One ordered list for launch day, so you don't re-read ten issues. Tick a box when its "Done when" is true. This page only lists what to check: it can't see Vercel or Shopify, so it never says what is set today. Built from [#80](https://github.com/denkoregroup/honeybees/issues/80).

Who: **David** does the Vercel, Shopify, GitHub and DNS steps. **Sarah** answers the questions marked waiting.

Never write a token, API key or signed URL into an issue, PR or this file. The repo is public.

## Status check, Dec 31, 2026

Read-only look by an agent at Vercel and a screenshot of Shopify's Domains page from David. No boxes below are ticked for you: tick them when you have seen it yourself. Names only, no values.

- **Domain:** `honeybeedesigns.shop` is added to the `honeybees` Vercel project, verified, and Vercel reports its DNS as correctly configured. `www` redirects to it. Shopify's Domains page shows `checkout.honeybeedesigns.shop` as connected and primary, and the root and `www` domains as disconnected. That matches steps 10, 11 and 13, so the switch looks done. Not verified: that the live pages load, and that a cart opens checkout on the subdomain (step 17).
- **`NEXT_PUBLIC_SITE_URL`:** set in Production and Preview to `https://honeybeedesigns.shop` (since Dec 8), which is step 12.
- **Token type:** `SHOPIFY_STOREFRONT_TOKEN_TYPE` is `public` in Production and Preview, which is the "Stay on public" option below.
- **Set in Vercel, Production and Preview:** `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_ACCESS_TOKEN`, `SHOPIFY_STOREFRONT_TOKEN_TYPE`, `CONTACT_EMAIL`, `NEXT_PUBLIC_SITE_URL`, and the Sentry names (`NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_PUBLIC_KEY`, `SENTRY_OTLP_TRACES_URL`, `SENTRY_VERCEL_LOG_DRAIN_URL`). `RESEND_API_KEY` is in Production only, as the table below expects. The Sentry names aren't in the table below yet.
- **`SHOPIFY_STOREFRONT_API_URL`:** not in the `honeybees` project (step 3). The second project in the other team wasn't checked.
- **Google Search Console:** David verified ownership of `honeybeedesigns.shop` as a Domain property on Dec 31. Still to do: submit `/sitemap.xml` there.
- **Not checked:** the GitHub Actions secrets, Resend domain verification, Shopify notification URLs and feeds (#44), branded checkout (#46) and the test order.

## Issues behind this list

- [#17 Use the one correct Vercel project and set the Shopify env vars](https://github.com/denkoregroup/honeybees/issues/17)
- [#18 Publish the catalog to the Headless channel and generate the private token](https://github.com/denkoregroup/honeybees/issues/18)
- [#22 Track Shopify failures and keep an integration-lessons log](https://github.com/denkoregroup/honeybees/issues/22)
- [#34 Contact form hardening, and the shop's own domain](https://github.com/denkoregroup/honeybees/issues/34)
- [#41 Shopify product images are blocked by next/image (no images.remotePatterns)](https://github.com/denkoregroup/honeybees/issues/41)
- [#43 Launch: checkout subdomain and domain cutover](https://github.com/denkoregroup/honeybees/issues/43)
- [#44 Launch: update notification URLs and ad/product feeds](https://github.com/denkoregroup/honeybees/issues/44)
- [#46 Launch: branded checkout and refunded test order](https://github.com/denkoregroup/honeybees/issues/46)
- [#59 Test the contact form end to end before launch](https://github.com/denkoregroup/honeybees/issues/59)
- [#74 Launch: confirm details with Sarah before go-live](https://github.com/denkoregroup/honeybees/issues/74)
- [#81 Launch: use Sarah's Gmail for contact and send from the shop's domain](https://github.com/denkoregroup/honeybees/issues/81)

## Waiting on Sarah / David

Not done until answered. Steps 14 and 21 depend on the first two.

- [ ] **Which inbox gets contact messages, and who owns the sending domain.** Waiting on Sarah ([#34](https://github.com/denkoregroup/honeybees/issues/34), [#59](https://github.com/denkoregroup/honeybees/issues/59)). [#81](https://github.com/denkoregroup/honeybees/issues/81) proposes Sarah's Gmail as the contact address and `noreply@honeybeedesigns.shop` as the sender.
- [ ] **Verify `honeybeedesigns.shop` in Resend.** David ([#81](https://github.com/denkoregroup/honeybees/issues/81)). Needs a login to wherever that domain's DNS lives. David says the DNS records are edited in Shopify admin > Settings > Domains (Dec 31), so it is the Shopify login.
- [ ] **Sarah's answers on copy, returns, hours and photos.** Waiting on Sarah. [#74](https://github.com/denkoregroup/honeybees/issues/74) says this blocks go-live.

## Before the switch

- [ ] **1. Confirm the one correct Vercel project** (David, [#17](https://github.com/denkoregroup/honeybees/issues/17))
  - Where: Vercel dashboard, project `honeybees` in the `denkoregroup` team. [AGENT_GUIDE](AGENT_GUIDE.md) says a second project, `honeybeedesigns`, lives in another team.
  - Do: on the other project, Settings > Git > Disconnect (or delete the project).
  - Done when: only the `honeybees` project builds this repo.

- [ ] **2. Check the env vars** (David, [#17](https://github.com/denkoregroup/honeybees/issues/17))
  - Where: Vercel > project > Settings > Environment Variables, and GitHub repo > Settings > Secrets and variables > Actions.
  - Do: compare against the table below. Write down names only.
  - Done when: every "required" name exists where the table says, for Production and Preview.

- [ ] **3. Remove `SHOPIFY_STOREFRONT_API_URL` from both Vercel projects** (David)
  - Where: Vercel > each project > Settings > Environment Variables.
  - Why: nothing in the code reads it.
  - Done when: it is gone from both projects. It takes effect on the next deployment: step 12 redeploys.

- [ ] **4. Run the Shopify check** (David)
  - Do: put the Shopify variables in `.env.local`, then run `pnpm verify:shopify` (needs Node 22.9 or newer).
  - Done when: it lists products, collections and one handle lookup, prints "null (expected)" for both missing handles, and ends with no error. If it says no products came back, products aren't published to the Headless channel ([SHOPIFY_LESSONS](SHOPIFY_LESSONS.md)).

- [ ] **5. Product photos show on a preview** (David, [#41](https://github.com/denkoregroup/honeybees/issues/41))
  - Where: open a recent preview deployment from Vercel > Deployments, then `/shop`.
  - Done when: product photos load on `/shop` and a product page. [AGENT_GUIDE](AGENT_GUIDE.md) notes the image host fix is already in the code, so #41 can likely be closed after this.

- [ ] **6. The shop is not password-protected** (David, [#43](https://github.com/denkoregroup/honeybees/issues/43))
  - Where: Shopify admin > Online Store > Preferences, password protection.
  - Done when: the password page is off.

- [ ] **7. Decide the token type** (David, [#18](https://github.com/denkoregroup/honeybees/issues/18)). See "Decision: private token" below.
  - Where: Vercel already has the Shopify keys with the token type set to `public` (David, Dec 1). This page can't see Vercel: check that Production and Preview both show `public`.
  - Done when: you ticked one option there, and Vercel Production and Preview match it. Redeploy after any change.

- [ ] **8. Branded checkout** (David, [#46](https://github.com/denkoregroup/honeybees/issues/46))
  - Where: Shopify admin > Settings > Checkout, then customize. Labels move around in Shopify: search "checkout" if you don't see it.
  - Do: set logo, colors and shop name.
  - Done when: the checkout shows the brand.

## Domain switch

Allow up to **48 hours** for DNS ([#43](https://github.com/denkoregroup/honeybees/issues/43)). Start at least two days before you want the site live. Do these in order.

- [ ] **9. Write down the old DNS records first** (David)
  - Where: wherever DNS is managed.
  - Do: copy every record for the domain (type, name, value) into a private note, not this repo. Include mail records. You change only the ones named below.
  - Done when: the list is saved. It is the way back.

- [ ] **10. Create the checkout subdomain** (David, [#43](https://github.com/denkoregroup/honeybees/issues/43))
  - Where: Shopify admin > Settings > Domains. If DNS is elsewhere, add a CNAME named `checkout` pointing to `shops.myshopify.com`.
  - Do: set its target to Online Store and its type to Primary.
  - Done when: Shopify shows the subdomain as connected.

- [ ] **11. Add the main domain to the Vercel project** (David)
  - Where: Vercel > `honeybees` > Settings > Domains.
  - Done when: Vercel shows the DNS values to use. Don't change DNS yet.

- [ ] **12. Set `NEXT_PUBLIC_SITE_URL` in Production and redeploy** (David, [#34](https://github.com/denkoregroup/honeybees/issues/34))
  - Where: Vercel > Settings > Environment Variables, then Deployments > Redeploy.
  - Value: the new domain, with `https://` and no trailing path.
  - Why redeploy: Next.js freezes `NEXT_PUBLIC_` values when it builds.
  - Done when: the new deployment is live.

- [ ] **13. Point the main domain at Vercel** (David, [#43](https://github.com/denkoregroup/honeybees/issues/43))
  - Do: add Vercel's values. Remove the leftover Shopify A/AAAA records on the root domain so they don't conflict. Leave other records alone.
  - Done when: DNS is saved. Then wait, up to 48 hours.

- [ ] **14. Verify the sending domain in Resend** (David, waiting, see above)
  - Where: Resend dashboard > Domains. Add the DNS records Resend shows, without removing others.
  - Done when: Resend shows the domain as verified.

- [ ] **15. Vercel shows the domain as valid** (David)
  - Where: Vercel > Settings > Domains.
  - Done when: no warning on the main domain, and it opens the new site.

## After the switch

- [ ] **16. Sitemap and robots use the new domain** (David)
  - Where: `/robots.txt` and `/sitemap.xml` on the new domain.
  - Done when: the sitemap line and every sitemap URL start with the new domain. If not, recheck `NEXT_PUBLIC_SITE_URL` and redeploy. The sitemap is cached up to 5 minutes.

- [ ] **17. A cart opens checkout on the subdomain** (David, [#43](https://github.com/denkoregroup/honeybees/issues/43))
  - Do: add a product to the cart, then press checkout.
  - Done when: the address starts with `checkout.` and the page loads.

- [ ] **18. Update notification URLs** (David, [#44](https://github.com/denkoregroup/honeybees/issues/44))
  - Where: Shopify admin > Settings > Notifications, Notification URLs.
  - Do: set it to the new domain. Check the order confirmation and shipping email templates for links to the old storefront.
  - Done when: no template links to the old storefront.

- [ ] **19. Product feeds** (David, [#44](https://github.com/denkoregroup/honeybees/issues/44))
  - Do: if Meta or Google feeds are in use (the repo doesn't say; ask Sarah), update their link rules to the new domain.
  - Done when: each active feed links to the new site, or none are in use.

## Test order and contact form

- [ ] **20. Test order, then refund it** (David, [#46](https://github.com/denkoregroup/honeybees/issues/46))
  - Do: on the new site, order with a discount code (have one ready: Shopify admin > Discounts), choose a shipping option and pay for real. Use a product with an "Other" color and type a requested color.
  - Check: checkout offers delivery only, with no Pickup. The confirmation email arrives, with links on the new domain. The order shows the size, style and color, and the requested color.
  - Then: Shopify admin > Orders > the order > Refund.
  - Done when: a refunded test order completed on the checkout subdomain.

- [ ] **21. Contact form, end to end** (David, [#59](https://github.com/denkoregroup/honeybees/issues/59)). Needs the inbox answer and step 14.
  - Check before: `RESEND_API_KEY` and `CONTACT_EMAIL` are set in the Production project, and the sending domain is verified in Resend.
  - Do: submit the form on the live site.
  - Done when: the email arrives in the chosen inbox (Sarah or David confirms), and replying goes to the customer's address you typed.

- [ ] **22. Form error state** (David, [#59](https://github.com/denkoregroup/honeybees/issues/59))
  - Do: on a Preview deployment only, set a wrong `RESEND_API_KEY`, submit the form, then put it back. Never do this on Production.
  - Done when: the form shows its error state, and the preview has the real key again.

## Decision: private token

For David ([#18](https://github.com/denkoregroup/honeybees/issues/18)). Facts:

- The code sends the token as private unless `SHOPIFY_STOREFRONT_TOKEN_TYPE` is `public`. If the variable is unset it assumes private.
- CI sets it to `public` in `.github/workflows/ci.yml`. The first CI build got a 403 because a public token was sent as private ([SHOPIFY_LESSONS](SHOPIFY_LESSONS.md)). That file says the type must be set in every environment that builds.
- Vercel: David says the Shopify keys are set there with the token type `public` (Dec 1). [#17](https://github.com/denkoregroup/honeybees/issues/17) still speaks of a private token, so the issue text is out of date. This page can't see Vercel: glance at Production and Preview to confirm.
- The Storefront token is only used on the server and never reaches the browser ([ARCHITECTURE](ARCHITECTURE.md)).
- With a private token, cart requests also send the buyer's IP to Shopify. With a public token they don't.
- #18 says that if the private token is refused (403) while the public one works, record the cause in the lessons log ([#22](https://github.com/denkoregroup/honeybees/issues/22)).

Options:

- [ ] **Stay on public** (what Vercel holds today, per David). Keep `SHOPIFY_STOREFRONT_TOKEN_TYPE=public` in Vercel Production and Preview. Skip the private-token step in #18.
- [ ] **Move to private.** Generate the private token in Shopify and store it only in Vercel (never in the repo). Set the type to `private` or remove it. Redeploy, run `pnpm verify:shopify`, add something to a cart. If it returns 403, record the cause in [SHOPIFY_LESSONS](SHOPIFY_LESSONS.md) and go back to public.

The rest of #18 (duplicate and empty collections) isn't a launch-day step here.

## Environment variable names

Names only, never values. "Should be set in" comes from the code and CI file, not from Vercel: tick them off in step 2.

| Name | Vercel Production | Vercel Preview | GitHub Actions | Required |
| --- | --- | --- | --- | --- |
| `SHOPIFY_STORE_DOMAIN` | yes | yes | secret | yes |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | yes | yes | secret | yes |
| `SHOPIFY_STOREFRONT_TOKEN_TYPE` | yes | yes | set to `public` in the workflow file | no, but see below |
| `SHOPIFY_STOREFRONT_API_VERSION` | no | no | no | no |
| `RESEND_API_KEY` | yes | only for the step 22 test | no | for the contact form |
| `CONTACT_EMAIL` | yes | no | no | no, but set it |
| `NEXT_PUBLIC_SITE_URL` | yes | no | no | no, but set it |
| `SHOPIFY_STOREFRONT_API_URL` | remove (step 3) | remove (step 3) | no | not read by the code |

Notes:

- The first two are required: without them the app won't start and a build fails ([README](../README.md)). Previews and CI build against the live store, so they need these too.
- Token type: the code accepts `private` or `public` and assumes `private` if it's unset. CI uses `public`, and David says Vercel does too (Dec 1). See "Decision: private token".
- `SHOPIFY_STOREFRONT_API_VERSION` has a default in the code. Leave it unset unless you mean to change it.
- `CONTACT_EMAIL` and `NEXT_PUBLIC_SITE_URL` have defaults in the code, but [#34](https://github.com/denkoregroup/honeybees/issues/34) says to set them explicitly. Once [#81](https://github.com/denkoregroup/honeybees/issues/81) is merged, the `CONTACT_EMAIL` default is Sarah's Gmail and the form sends from `noreply@honeybeedesigns.shop`. Before that, both use `honeybeedesigns.com`, a domain Sarah doesn't appear to own.
- `NEXT_PUBLIC_SITE_URL` is read at build time: redeploy after changing it.
- A Vercel env var change only applies to new deployments.

## If something goes wrong

Put the DNS records from step 9 back. That is also a DNS change, so allow time for it to spread. Nothing in this runbook changes the code.
