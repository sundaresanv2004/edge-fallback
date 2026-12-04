"use client"

import { Button } from "@/components/ui/button"
import { openMail, type MailDraft } from "@/lib/mailto"

interface EmailButtonProps extends Omit<
  React.ComponentProps<typeof Button>,
  "onClick"
> {
  draft: MailDraft
}

/** Opens the visitor's mail client. The address is built only on click. */
export function EmailButton({
  draft,
  size = "lg",
  ...props
}: EmailButtonProps) {
  return <Button size={size} onClick={() => openMail(draft)} {...props} />
}
