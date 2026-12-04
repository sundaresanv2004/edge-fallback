# Roadmap

The app is being rebuilt from scratch on the shadcn `base-sera` preset. The
previous version lives in `old-ui/` (git-ignored, reference only). Structure
and conventions are in [`ARCHITECTURE.md`](./ARCHITECTURE.md).

## Phase 1 — Foundation ✅

- [x] Archive the old app into `old-ui/`
- [x] Scaffold Next.js 16 + shadcn (`--preset b6mH2lgMGe`, Base UI, lucide)
- [x] Fonts: Bricolage Grotesque (headings), Space Grotesk (body), Geist Mono (labels)
- [x] Dark-only theme, entrance animations, reduced-motion support
- [x] Home page (`/`)
- [x] Site config, metadata, icons, `robots.ts` (disallow all)
- [x] Folder structure and docs

## Phase 2 — Sleeping and moved pages ✅

- [x] Shared `FallbackView` shell; copy per state in `fallback-content.ts`
- [x] `/<app>/<path…>` sleeping page with request-access email
- [x] `/moved/<app>/<path…>` moved page, registry in `config/moved-apps.ts`
- [x] Sleeping URL of a moved app redirects to its moved page
- [x] Per-page titles
- [ ] Remove the `old-test-app` preview entry from `config/moved-apps.ts`

## Phase 3 — Cloudflare Worker for sleeping apps

- [ ] `worker/` — Cloudflare Worker on each app's route: proxy to the origin;
      on 502/503/504/522 or timeout, fetch `fallback/<app>/<path>` and return it
      with `503` + `Retry-After`, URL unchanged.
- [ ] `assetPrefix` in `next.config.ts` so the fallback's `/_next/*` assets
      load from the fallback domain, not the sleeping app's domain.
- [ ] Optional: "Wake it up" button that asks the Worker to start the app.

## Phase 4 — Error states

- [ ] `app/not-found.tsx` and `app/error.tsx` in the same visual language
      (old: `old-ui/app/not-found.tsx`, `old-ui/app/error.tsx`).

## Phase 5 — Production hardening

- [ ] Security headers in `next.config.ts` (old: `old-ui/next.config.mjs`).
- [ ] `proxy.ts`: nonce-based Content Security Policy (old: `old-ui/proxy.ts`).
- [ ] Vercel Analytics and Speed Insights (if still wanted).
- [ ] Open Graph image (`app/opengraph-image.tsx`) using the brand fonts.

## Phase 6 — Cleanup

- [ ] Delete `old-ui/` once every phase above is ported.
