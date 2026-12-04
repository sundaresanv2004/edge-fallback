# Roadmap

Structure and conventions are in [`ARCHITECTURE.md`](./ARCHITECTURE.md). The
previous version of the app is in git history (commit `103ce0a`).

## Phase 1 — Foundation ✅

- [x] Next.js 16 + shadcn (`--preset b6mH2lgMGe`, Base UI, lucide)
- [x] Fonts: Bricolage Grotesque (headings), Space Grotesk (body), Geist Mono (labels)
- [x] Dark-only theme, entrance animations, reduced-motion support
- [x] Home page (`/`)
- [x] Site config, metadata, icons, `robots.ts` (disallow all)

## Phase 2 — Sleeping and moved pages ✅

- [x] Shared `FallbackView` shell; copy per state in `fallback-content.ts`
- [x] `/<app>/<path…>` sleeping page with request-access email
- [x] `/moved/<app>/<path…>` moved page; details come from the redirect
      rule's query string, checked against `MOVED_ALLOWED_DOMAINS`
- [x] Per-page titles

## Phase 3 — Error states and hardening ✅

- [x] `app/not-found.tsx` and `app/error.tsx`
- [x] Security headers and `X-Robots-Tag` in `next.config.ts`
- [x] Content Security Policy in `next.config.ts`
- [x] Vercel Analytics and Speed Insights
- [x] Remove the old app

## Phase 4 — Cloudflare Worker for sleeping apps

- [ ] `worker/` — Cloudflare Worker on each app's route: proxy to the origin;
      on 502/503/504/522 or timeout, fetch `fallback/<app>/<path>` and return it
      with a 503 status and `Retry-After`, URL unchanged.
- [ ] `assetPrefix` in `next.config.ts` so the fallback's `/_next/*` assets
      load from the fallback domain, not the sleeping app's domain.
- [ ] Optional: "Wake it up" button that asks the Worker to start the app.

## Later

- [ ] Open Graph image (`app/opengraph-image.tsx`) using the brand fonts.
