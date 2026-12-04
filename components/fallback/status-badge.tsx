import { cn } from "@/lib/utils"

interface StatusBadgeProps extends React.ComponentProps<"div"> {
  label: string
  /** Square marker before the label: none, static, or pulsing. */
  indicator?: "none" | "dot" | "pulse"
}

export function StatusBadge({
  label,
  indicator = "none",
  className,
  ...props
}: StatusBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 border-b border-border pt-1 pb-1.5 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase",
        className
      )}
      {...props}
    >
      {indicator !== "none" ? (
        <span className="relative flex size-1.5">
          {indicator === "pulse" ? (
            <span className="absolute inline-flex size-full animate-ping-slow bg-primary" />
          ) : null}
          <span className="relative inline-flex size-1.5 bg-primary" />
        </span>
      ) : null}
      <span>{label}</span>
    </div>
  )
}
