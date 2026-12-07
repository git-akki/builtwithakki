# Handoff: 2026-12-07

## 1. Goal
buildwithakash.in (the Instagram bio link) moves from Vercel to Cloudflare, and becomes the home of every reel freebie: Instagram reels end "Comment KEYWORD", the DM links to buildwithakash.in/free/<keyword>, and each guide ends with the free ops audit form.

## 2. Current state
- Committed locally on branch `fix/ig-landing-trust-fixes`, NOT pushed: `26d45d0` (Cloudflare Worker + D1 + audit form, the 2026-10-28 work) and `efb555f` (/free guides).
- /free and /free/:slug built: 37 guides, one per batch-01 reel keyword (content/inbox/batch-01-founder-reels/topics.md). Keyword lookup is case-insensitive (/free/SPAM works). Unknown slug shows the 404 page.
- Checked locally on a production build (vite preview): index lists 37 guides, guide pages render steps, copy buttons, sources and the audit form (lead source `guide-<slug>`); no horizontal overflow at 390 px.
- `npm test` 25/25 (20 worker + 5 content). App type check: only the old `inert` error in WebsiteShowcase.tsx. Lint clean on changed files. `vite build` passes; guide pages are lazy chunks.
- NOT deployed: wrangler login expired on 2026-12-07 and both tokens in `~/Work/Personal/.env` (CLOUDFLARE_API_TOKEN, CF_TOKEN) fail Workers auth (code 10000). The test URL https://builtwithakki.akashyadav.workers.dev still serves the 2026-10-28 build.
- Live buildwithakash.in is still the Aug 19 Vercel build (x-vercel-id header seen 2026-12-07). Its contact form is broken (dead Supabase).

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
- 2026-12-07: gstack headless browser cannot read Instagram (logged out); not related to this repo.

## 6. Next steps
1. Akash, in Terminal: `cd ~/Work/Personal/builtwithakki`, `npx wrangler login`, `npm run deploy`. Then open https://builtwithakki.akashyadav.workers.dev/free/spam and check it.
2. Cutover (Cloudflare dashboard, about 5 min, menu path unverified): note the current DNS records for `@` and `www` of buildwithakash.in, delete those two, then Workers & Pages, builtwithakki, Settings, Domains & Routes, add custom domains `buildwithakash.in` and `www.buildwithakash.in`. Then set REDIRECT_WWW to "true" in wrangler.jsonc and `npm run deploy`.
3. After cutover, check these return 200 signed out: https://buildwithakash.in/free , https://buildwithakash.in/free/spam . Submit the audit form once from a guide page and confirm the D1 row has source ending in guide-spam.
4. Resend: verify buildwithakash.in at resend.com/domains, set FROM_EMAIL and CONFIRMATION_FROM, set TO_EMAIL back to work.17akki.akash@gmail.com, `npm run deploy`.
5. Delete QA rows: `npx wrangler d1 execute builtwithakki-leads --remote --command "DELETE FROM leads WHERE email LIKE 'work.17akki.akash+qa@%'"`.
6. Push the branch / merge to main only after cutover (main may still auto-deploy to Vercel).
7. Before each reel posts: re-check that guide's "Check before filming" items; if a fact changed, edit the guide and redeploy. Keep slugs in sync with topics.md (the content test enforces it).
8. After a week on Cloudflare: delete the Vercel project and `.migration/`.
