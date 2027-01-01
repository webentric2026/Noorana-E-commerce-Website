# Deploying House of Nooranaa on Cloudflare Workers

This Next.js 16 app deploys to **Cloudflare Workers** through the
official OpenNext adapter (`@opennextjs/cloudflare`, see
`open-next.config.ts` + `wrangler.jsonc`). Prerendered pages and static
assets are served from Cloudflare's edge cache; dynamic routes render
in the Worker. No pages, routes or features need to change.

## Option A — Workers Builds (Git integration, recommended)

1. Push this repository to GitHub/GitLab.
2. Cloudflare dashboard → **Workers & Pages → Create → Workers** →
   connect the repository (Workers Builds).
3. Build settings (pre-filled from `wrangler.jsonc` where applicable):
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
4. Add the environment variables below, then deploy. Every push/PR
   gets a preview deployment.

## Option B — Wrangler CLI

```bash
npm install
npx wrangler login          # once, opens browser auth
npm run deploy:cf           # opennextjs-cloudflare build + deploy
```

Local production-shaped preview of the Worker build:

```bash
npm run preview:cf          # http://localhost:8787
```

## Environment variables

Set in **Workers → Settings → Variables** (or `.dev.vars` locally —
see `.dev.vars.example`; never commit `.dev.vars`):

| Variable                        | Required          | Notes                                                                    |
| ------------------------------- | ----------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`      | For real accounts | Supabase project URL                                                     |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For real accounts | Public anon key only — never the service-role key                        |
| `NEXT_PUBLIC_DEMO_AUTH`         | No                | `true` only on staging/demo deploys to force browser-local demo accounts |

`NEXT_PUBLIC_*` values are baked in at **build** time, so change them
and redeploy (a new build) for them to take effect. Without the
Supabase variables the demo auth mode (clearly labelled in the UI)
powers login/signup/account testing, payments show their honest
"not available yet" state, and checkout runs in frontend demo mode.

## Supabase side (when connecting a real project)

- **Auth → URL Configuration → Redirect URLs:** add
  `https://<your-worker-domain>/auth/reset-password` and
  `https://<your-worker-domain>/login`.
- **Auth → Email Templates:** keep confirmation + password-reset
  templates enabled if email confirmation is required at signup.
- Future: `orders`, `addresses`, `profiles` tables with RLS
  (`user_id = auth.uid()`), and Edge Functions for authoritative
  pricing, order creation, Razorpay/PayPal initiation + verification
  - webhooks, and protected guest-order lookup.

## Custom domain

Workers → **Settings → Domains & Routes → Add custom domain**, then
update the Supabase redirect allowlist with the production domain.

## Notes & limits

- The Worker bundle must fit Cloudflare's limits (free plan: 3 MiB
  compressed). If a future build exceeds it, the Workers Paid plan
  ($5/mo) raises the limit to 10 MiB — the build output reports the
  bundle size on every `preview:cf`/`deploy:cf` run.
- `cacheComponents`/`partialPrefetching` are deliberately **off** in
  `next.config.ts`: enabling them can hang the Workers runtime under
  OpenNext (known upstream issue). This app uses Suspense boundaries
  but no `'use cache'` directives, so nothing is lost.
- Incremental cache defaults to the read-only static-assets cache:
  prerendered catalogue pages are served from the edge cache with no
  extra bindings required. If ISR/revalidation is ever introduced,
  add an R2/KV incremental cache in `open-next.config.ts`.
- `next/image` optimization uses the `IMAGES` binding declared in
  `wrangler.jsonc` (Cloudflare Images).

## Post-deploy checklist

- Homepage, category pages, product pages, Best Sellers render
- Favicon (gold “N”) shows in the browser tab
- Dynamic routes work on refresh (product, order confirmation)
- Login split layout fits one screen; demo or real sign-in works
- Bag → checkout steps navigate and guard correctly
- Images load optimized (no broken `/_next/image` requests)
