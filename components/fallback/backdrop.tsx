const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"

/** Fixed page background: grain texture and a soft top-left glow. */
export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div
        className="absolute inset-0 z-10 opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: NOISE_SVG }}
      />
      <div className="absolute -top-[20%] -left-[10%] size-[50vw] rounded-full bg-foreground/5 blur-[120px]" />
    </div>
  )
}
