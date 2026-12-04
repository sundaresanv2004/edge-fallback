import type { LucideIcon } from "lucide-react"

interface DetailRowProps {
  icon: LucideIcon
  label: string
  children: React.ReactNode
}

/** Bordered single-line detail, e.g. the requested path or a new address. */
export function DetailRow({ icon: Icon, label, children }: DetailRowProps) {
  return (
    <div className="flex max-w-full items-center gap-3 border-l-2 border-border pl-4 text-sm text-muted-foreground">
      <Icon className="size-4 shrink-0" />
      <span className="truncate">
        {label}: <span className="text-foreground">{children}</span>
      </span>
    </div>
  )
}
