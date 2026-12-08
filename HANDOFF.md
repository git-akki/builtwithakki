# Handoff: 2026-12-08

## 1. Goal
buildwithakash.in (the Instagram bio link) moves from Vercel to Cloudflare, and becomes the home of every reel freebie: Instagram reels end "Comment KEYWORD", the DM links to buildwithakash.in/free/<keyword>, and each guide ends with the free ops audit form.

## 2. Current state
- DEPLOYED 2026-12-08: version 80ba5004-29c4-4057-bd13-13916fae04f7, from branch `fix/ig-landing-trust-fixes` at `996c868`. Branch committed locally, NOT pushed.
- www.buildwithakash.in is now a Workers custom domain and serves the Cloudflare build (server: cloudflare, no x-vercel-id). /free and all 37 /free/<keyword> guides render live (checked in a real browser, ok=37).
- Apex buildwithakash.in is STILL on Vercel (x-vercel-id) and redirects to www, so every link works, but the apex cutover is not done. REDIRECT_WWW is still "false".
- Deploy used an account API token Akash pasted in chat on 2026-12-08 (valid on /accounts/774ef1aff85a0f549e18d729866ed821/tokens/verify). It is not saved anywhere. Its DNS permissions are unknown. The two tokens in ~/Work/Personal/.env are still dead.
- Guides carry no client business details since `996c868` (counts, payment plans, post stats removed). Tests 25/25, build passes.

## 3. Active files
- `src/content/freebies/types.ts`: Guide type (plain strings, no markdown).
- `src/content/freebies/fixes-1.ts`, `fixes-2.ts`, `stories.ts`, `changes-and-takes.ts`: the 37 guides. Sources and checked dates per guide.
- `src/content/freebies/index.ts`: GUIDES list, category labels, findGuide().
- `src/content/freebies/freebies.test.ts`: every reel keyword has a guide; unique slugs; https sources; no em dashes; no client names.
- `src/pages/FreeIndex.tsx`, `src/pages/FreeGuide.tsx`: the two pages.
- `src/components/AuditForm.tsx`: new optional props source / heading / intro.
- `src/App.tsx`: lazy routes /free and /free/:slug. `src/components/Footer.tsx`: "Free guides" link.
- `wrangler.jsonc`, `worker/*`: unchanged since 26d45d0.

## 4. Changes made
- `26d45d0` Move hosting to Cloudflare Workers + D1, add ops audit form (committed the uncommitted 2026-10-28 work).
- `efb555f` Add /free guides: one page per reel keyword.
- `996c868` Remove client business details from free guides.
- `410994d` Docs-style layout for /free (sidebar with search, On this page, previous/next, phone drawer). Deployed 2026-12-08 as version 1ab341d5-674f-4e57-8ff6-ea4df291821b, checked live.
- `3190627` + `5be2971` Copy for ChatGPT / Claude: icon button (same as code copy) with hover label, top of the On this page column, beside the breadcrumb on smaller screens. Deployed as 5a8fc5a3-fcdd-494b-a948-a59b00ad1e56.
- Copy button with ChatGPT/Claude/Gemini marks + fade label (BrandMarks.tsx), circular headshot favicon set (favicon.ico, -32, -192, -512, apple-touch-icon) linked in index.html, collapsible sidebar groups + hide/show sidebar (remembered in localStorage "free-sidebar").
- 2026-12-08: `npm run deploy` with the pasted account token + CLOUDFLARE_ACCOUNT_ID; www custom domain attached by the deploy.

## 5. Failed attempts
- First audit read "$0" on the case card as a second overnight cost. It was the count-up animation caught before it scrolled into view. Always read the component before calling something a contradiction.
- Pre-existing type errors (not from this change): `src/components/route.ts` imports `next/server`, `reply_to` in `CreateEmailOptions`, and an `inert` prop in `WebsiteShowcase.tsx`. (2026-10-28: the first two are gone with the deleted files; `inert` remains.)
- 2026-10-28: Cloudflare DNS backup and domain attach failed. Both tokens (`CLOUDFLARE_API_TOKEN`, `CF_TOKEN`) return "Authentication error" on `/zones/{id}/dns_records`; Workers custom domain PUT returns 100117 "already has externally managed DNS records". A token with Zone DNS Edit is needed, or do it in the dashboard.
- 2026-10-28: Supabase export failed: project host does not resolve (curl 000). Restore the project in the Supabase dashboard before export is possible.
- 2026-10-28: Resend 403 "You can only send testing emails to your own email address (akashy8889@gmail.com)". The old Vercel notifications to work.17akki never delivered either.
- 2026-10-28: Headless gstack browse cannot pass Turnstile (no token issued). Use a real Chrome session for form QA.
- 2026-10-28: `@cloudflare/vitest-pool-workers` was the approved test runner, but its API changed across versions (SELF/env moved to cloudflare:workers). Tests run in plain vitest with fakes instead; live provider behavior was checked on workers.dev.
- 2026-10-28: `npm install wrangler@4` with `@cloudflare/workers-types@4` hits ERESOLVE; wrangler 4.154 wants workers-types ^5.
- 2026-12-07: `wrangler deploy` with CLOUDFLARE_API_TOKEN and CF_TOKEN from ~/Work/Personal/.env: "Authentication error [code: 10000]", then "Too many authentication failures [code: 10502]". Do not retry those tokens; run `npx wrangler login` interactively instead.
- 2026-12-08: checking /free/<slug> with curl returned 200 for every path, real or not, because the Worker serves the SPA fallback. Render pages in a browser to verify a guide exists.
- 2026-12-07: gstack headless browser cannot read Instagram (logged out); not related to this repo.

## 6. Next steps
1. Akash: rotate the token pasted in chat (Cloudflare dashboard, API tokens), then put the new one in ~/Work/Personal/.env as CLOUDFLARE_API_TOKEN with CLOUDFLARE_ACCOUNT_ID=774ef1aff85a0f549e18d729866ed821 for future deploys.
2. Apex cutover (needs Akash's OK, live DNS): note the current `@` record of buildwithakash.in, delete it, add `buildwithakash.in` as a Workers custom domain on builtwithakki. Then set REDIRECT_WWW to "true" if apex should be canonical (decide which host is canonical first), `npm run deploy`.
3. After cutover: check https://buildwithakash.in/free and /free/spam render in a browser (the SPA returns 200 for every path, so curl proves nothing). Submit the audit form once from a guide page and confirm the D1 row source ends in guide-spam.
4. Resend: verify buildwithakash.in at resend.com/domains, set FROM_EMAIL and CONFIRMATION_FROM, set TO_EMAIL back to work.17akki.akash@gmail.com, `npm run deploy`.
5. Delete QA rows: `npx wrangler d1 execute builtwithakki-leads --remote --command "DELETE FROM leads WHERE email LIKE 'work.17akki.akash+qa@%'"`.
6. Push the branch / merge to main only after cutover (main may still auto-deploy to Vercel).
7. Before each reel posts: re-check that guide's "Check before filming" items; if a fact changed, edit the guide and redeploy. Keep slugs in sync with topics.md (the content test enforces it).
8. After a week on Cloudflare: delete the Vercel project and `.migration/`.
