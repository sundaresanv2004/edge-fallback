/** Huge outlined word that slides in behind the content. */
export function Watermark({ text }: { text: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-[5%] bottom-12 animate-slide-in-watermark font-heading text-[18vw] leading-none tracking-tighter text-transparent select-none [-webkit-text-stroke:2px_var(--foreground)]"
    >
      {text}
    </div>
  )
}
