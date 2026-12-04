import { siteConfig } from "@/config/site"

export interface MailDraft {
  subject?: string
  body?: string
}

/** Builds a mailto: URL. Call only in the browser so the address stays out of the HTML. */
export function buildMailto({ subject, body }: MailDraft = {}) {
  const address = `${siteConfig.email.user}@${siteConfig.email.domain}`
  const params = new URLSearchParams()
  if (subject) params.set("subject", subject)
  if (body) params.set("body", body)
  // Mail clients expect %20, not +, for spaces.
  const query = params.toString().replace(/\+/g, "%20")
  return `mailto:${address}${query ? `?${query}` : ""}`
}

export function openMail(draft?: MailDraft) {
  window.location.href = buildMailto(draft)
}
