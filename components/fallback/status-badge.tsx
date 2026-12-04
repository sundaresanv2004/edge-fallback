import { cn } from "@/lib/utils"

interface StatusBadgeProps extends React.ComponentProps<"div"> {
  label: string
  live?: boolean
}

export function StatusBadge({
  label,
  live = false,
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
      {live ? (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping-slow bg-primary" />
          <span className="relative inline-flex size-1.5 bg-primary" />
        </span>
      ) : null}
      <span>{label}</span>
    </div>
  )
}
