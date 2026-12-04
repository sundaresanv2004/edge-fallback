<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Edge Fallback — agent guide

Fallback landing page for paused apps: visitors are redirected here and told
the app is available on request. Next.js 16 (App Router), React 19,
Tailwind CSS 4, shadcn/ui (`base-sera` preset on Base UI), TypeScript.

Read before changing code:

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — folder structure, layer rules
- [`docs/DESIGN.md`](docs/DESIGN.md) — fonts, tokens, buttons, motion
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — what is done and what comes next

## Commands

```bash
npm run dev         # dev server on :3000
npm run build       # production build
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run format      # prettier --write
```

Run `typecheck`, `lint` and `build` before calling work done.

## Rules

- **Structure:** routes in `app/` stay thin; UI in `components/<feature>/`;
  constants in `config/`; pure helpers in `lib/`. One component per file,
  kebab-case filenames, named exports.
- **Server components by default.** `"use client"` only on the smallest leaf
  that needs state, effects or event handlers.
- **shadcn first.** Use the shadcn skill (`.claude/skills/shadcn`). Add
  components with `npx shadcn@latest add <name>`; never hand-write a component
  that exists in the registry. Do not restyle `components/ui/*` from call
  sites — change variants in the component file if the design system changes.
- **Base UI, not Radix:** custom triggers use `render={<a … />}`, not
  `asChild`. Non-button elements need `nativeButton={false}`.
- **Icons:** `lucide-react` only, with `data-icon` inside buttons.
- **Styling:** semantic tokens only, `gap-*` not `space-*`, `size-*` for
  squares, `cn()` for conditional classes. Dark theme only.
- **Config:** names, URLs and contact details come from `config/site.ts`.
  Never hard-code the contact email in markup — use `lib/mailto.ts`.
- **Public repo:** never commit app names, domains or other deployment
  details. They belong in Cloudflare rules or environment variables
  (documented in `.env.example`).
- **Redirect targets:** a URL taken from the request must pass the
  `MOVED_ALLOWED_DOMAINS` check in `lib/moved.ts`. Never link to an
  unchecked URL.
- **SEO:** the site is intentionally not indexed (`robots.ts` disallows all,
  metadata sets `noindex`). Keep it that way.
- **Docs:** when you finish a roadmap item or change the structure, update
  `docs/ROADMAP.md` and `docs/ARCHITECTURE.md` in the same change.
