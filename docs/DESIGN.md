# Design

## Foundation

- **Preset:** shadcn `base-sera` (`--preset b6mH2lgMGe`) on Base UI, zinc base
  colour, square corners, lucide icons. See `components.json`.
- **Theme:** dark only. `<html class="dark">` is set in `app/layout.tsx`; there
  is no theme switcher.
- **Tokens:** use semantic classes — `bg-background`, `text-foreground`,
  `text-muted-foreground`, `border-border`, `bg-primary`. Never raw colours
  (`text-white/60`, `bg-zinc-900`).

## Typography

| Role    | Font                     | Class          | Use                          |
| ------- | ------------------------ | -------------- | ---------------------------- |
| Heading | Bricolage Grotesque, 800 | `font-heading` | Page titles, watermark       |
| Body    | Space Grotesk            | `font-sans`    | Default for all text         |
| Label   | Geist Mono               | `font-mono`    | Status badges, small caps UI |

Headline scale: `text-4xl → sm:text-5xl → md:text-6xl → lg:text-[4.5rem]`,
`tracking-tighter`. The second half of a headline is `text-muted-foreground`.

Labels: `font-mono text-[10.5px] tracking-[0.22em] uppercase`.

## Components

- **Buttons:** always `Button` from `@/components/ui/button` — the preset's
  square, uppercase style is the look of this site. Primary action =
  `variant="default"`, secondary = `variant="ghost"`, both `size="lg"`.
  Links use `render={<a … />}` with `nativeButton={false}`.
- **Icons in buttons:** `data-icon="inline-start" | "inline-end"`, no size
  classes.
- Before writing custom markup, check whether a shadcn component exists
  (`npx shadcn@latest search`).

## Motion

| Utility                      | Effect                           |
| ---------------------------- | -------------------------------- |
| `animate-spring-up`          | Fade + rise 30px, 1s spring ease |
| `animate-slide-in-watermark` | Slide from right to 4% opacity   |
| `animate-ping-slow`          | Pulsing status dot               |

Stagger entrance with `<Reveal delay={ms}>` in 100ms steps. All motion
collapses under `prefers-reduced-motion`.

## Layout

- Content is left-aligned, `max-w-3xl`, vertically centred in `min-h-dvh`.
- Page padding: `px-6 sm:px-12 md:px-24`, `py-24`.
- On mobile, action buttons stack full-width.
