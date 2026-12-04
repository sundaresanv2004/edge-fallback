import { Button } from "@/components/ui/button"

interface LinkButtonProps extends Omit<
  React.ComponentProps<typeof Button>,
  "render" | "nativeButton"
> {
  href: string
  /** Open in a new tab. */
  external?: boolean
}

export function LinkButton({
  href,
  external = false,
  size = "lg",
  ...props
}: LinkButtonProps) {
  return (
    <Button
      size={size}
      nativeButton={false}
      render={
        <a
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        />
      }
      {...props}
    />
  )
}
