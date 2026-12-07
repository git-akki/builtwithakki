# Handoff: 2026-10-28

## 1. Goal
Move buildwithakash.in (the Instagram bio link) from Vercel to Cloudflare, under the Cloudflare account "Akashy8889@gmail.com's Account", with leads stored in Cloudflare D1 (Supabase free tier pauses) and a new free ops audit form on the homepage.

## 2. Current state
- **Built, tested and running on the test URL:** https://builtwithakki.akashyadav.workers.dev (Worker `builtwithakki`, version 4670662a). Both forms passed end to end in a real browser: rows 1 (audit) and 2 (contact) in D1 are QA rows from 2026-10-28.
- **Not live yet.** buildwithakash.in still serves the Aug 19 Vercel build (origin/main f87fa07). Cutover is blocked: attaching the domain to the Worker fails with Cloudflare error 100117 (existing DNS records), and neither token in `~/Work/Personal/.env` has DNS read or edit permission.
- **The live contact form is already broken**: the Supabase project host (`mpuykqlqwqwndrhvycma`) no longer resolves in DNS (paused or deleted). Old leads could not be exported.
- **Email:** the Resend account belongs to akashy8889@gmail.com and the sender is the test address `onboarding@resend.dev`, which can only mail that account's own inbox. Notifications now go to akashy8889@gmail.com (test send delivered). The audit confirmation email to the visitor is off until a sending domain is verified (secret `CONFIRMATION_FROM`).
- Tests: `npm test` 20/20 pass (Node, fakes for D1/Turnstile/Resend). `tsc -p worker/tsconfig.json` clean. App type check has one pre-existing error (`inert` in WebsiteShowcase.tsx).
- Nothing committed or pushed (on purpose: no push keeps the Vercel rollback intact). Branch `fix/ig-landing-trust-fixes` = main + working tree.

## 3. Active files
- `wrangler.jsonc`: Worker config. account_id pinned to Akashy8889's account, assets from dist/, run_worker_first true (needed for the www to apex redirect), D1 binding DB, TO_EMAIL var.
- `worker/index.ts`: router, www 301 to apex, honeypot, Turnstile check, field validation.
- `worker/contact.ts`, `worker/audit.ts`: per-form field rules and D1 insert. Audit sends the confirmation (max one per address per day) only when CONFIRMATION_FROM is set.
- `worker/email.ts`: escapeHtml, Resend REST call, sends after the response (a failed send is logged, visitor still sees success).
- `worker/worker.test.ts`: 20 tests.
- `migrations/0001_leads.sql`: leads table (applied to remote D1 `builtwithakki-leads`, id 2872af7f-9d31-4985-98e1-7c6545eed25e).
- `src/components/AuditForm.tsx` (new, on homepage before Book a Call), `src/components/Turnstile.tsx` (new), `src/components/Contact.tsx` (sends turnstileToken).
- `src/pages/Privacy.tsx`: names Cloudflare (hosting, D1, Turnstile), audit form, confirmation email.
- `scripts/check-env.mjs` + `npm run deploy` (check env, test, build, wrangler deploy).
- `.migration/` (git-excluded, chmod 600): `vercel.production.env` (pulled secrets), `turnstile.json` (widget sitekey + secret). Delete after cutover.
- `.env.production.local` (gitignored): VITE_TURNSTILE_SITE_KEY.
- Eng review: `~/.gstack/projects/git-akki-builtwithakki/fix-ig-landing-trust-fixes-eng-review-20261028-123057.md`.

## 4. Changes made
- Deleted: `api/contact.js`, `api/route.js`, `vercel.json`, `src/components/route.ts`, `src/lib/supabase.ts`, `.github/workflows/deploy.yml` (Vercel deploy job). Removed packages `@vercel/speed-insights`, `@supabase/supabase-js`, `resend`; added dev `wrangler`, `vitest`, `@cloudflare/workers-types`.
- Removed SpeedInsights from `src/App.tsx`. `.env.example` rewritten for Cloudflare.
- Cloudflare (account 774ef1af): created D1 `builtwithakki-leads`, Turnstile widget "buildwithakash.in forms" (domains: apex, www, workers.dev, localhost), Worker `builtwithakki` with secrets RESEND_API_KEY, FROM_EMAIL, TURNSTILE_SECRET_KEY.
- Vercel: `vercel link` created `.vercel/` (gitignored); env pulled, nothing changed in Vercel.
- No commits.

## 5. Failed attempts
- First audit read "$0" on the case card as a second overnight cost. It was the count-up animation caught before it scrolled into view. Always read the component before calling something a contradiction.
- Pre-existing type errors (not from this change): `src/components/route.ts` imports `next/server`, `reply_to` in `CreateEmailOptions`, and an `inert` prop in `WebsiteShowcase.tsx`. (2026-10-28: the first two are gone with the deleted files; `inert` remains.)
- 2026-10-28: Cloudflare DNS backup and domain attach failed. Both tokens (`CLOUDFLARE_API_TOKEN`, `CF_TOKEN`) return "Authentication error" on `/zones/{id}/dns_records`; Workers custom domain PUT returns 100117 "already has externally managed DNS records". A token with Zone DNS Edit is needed, or do it in the dashboard.
- 2026-10-28: Supabase export failed: project host does not resolve (curl 000). Restore the project in the Supabase dashboard before export is possible.
- 2026-10-28: Resend 403 "You can only send testing emails to your own email address (akashy8889@gmail.com)". The old Vercel notifications to work.17akki never delivered either.
- 2026-10-28: Headless gstack browse cannot pass Turnstile (no token issued). Use a real Chrome session for form QA.
- 2026-10-28: `@cloudflare/vitest-pool-workers` was the approved test runner, but its API changed across versions (SELF/env moved to cloudflare:workers). Tests run in plain vitest with fakes instead; live provider behavior was checked on workers.dev.
- 2026-10-28: `npm install wrangler@4` with `@cloudflare/workers-types@4` hits ERESOLVE; wrangler 4.154 wants workers-types ^5.

## 6. Next steps
1. Cutover (Akash, Cloudflare dashboard, ~5 min): DNS for buildwithakash.in: screenshot or export the current records for `@` and `www` first, then delete those two records. Then Workers & Pages, `builtwithakki`, Settings, Domains & Routes, add custom domains `buildwithakash.in` and `www.buildwithakash.in` (menu path unverified). Or create a token with Zone DNS Edit + Workers Routes Edit for this zone and ask Claude to do it.
2. After cutover, check: `https://buildwithakash.in/?utm_source=instagram&utm_medium=bio&utm_campaign=profile` returns 200, `https://www.buildwithakash.in/ai?x=1` returns 301 to the apex with `?x=1`, submit both forms once from a real browser.
3. Resend: verify buildwithakash.in at resend.com/domains (needs the DNS records it shows), set secret FROM_EMAIL to e.g. hello@buildwithakash.in, set CONFIRMATION_FROM to the same, set TO_EMAIL back to work.17akki.akash@gmail.com in wrangler.jsonc, `npm run deploy`.
4. Delete the 2 QA rows: `npx wrangler d1 execute builtwithakki-leads --remote --command "DELETE FROM leads WHERE email LIKE 'work.17akki.akash+qa@%'"`.
5. Review the diff, then commit (nothing committed yet). Pushing main to GitHub may trigger a Vercel deploy if Git integration is on; after cutover that no longer matters.
6. After a week on Cloudflare: delete the Vercel project, delete `.migration/`.
7. Optional: restore Supabase in its dashboard and export old leads (`.migration/` notes the URL).
