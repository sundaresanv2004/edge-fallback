import { cn } from "@/lib/utils"

interface RevealProps extends React.ComponentProps<"div"> {
  /** Animation delay in milliseconds. */
  delay?: number
}

/** Fades and springs its children up on first paint. */
export function Reveal({ delay = 0, className, style, ...props }: RevealProps) {
  return (
    <div
      className={cn("animate-spring-up", className)}
      style={{ animationDelay: `${delay}ms`, ...style }}
      {...props}
    />
  )
}
