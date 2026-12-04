import type { MovedApp } from "@/config/moved-apps"
import type { MailDraft } from "@/lib/mailto"

export interface FallbackContent {
  status: string
  /** Whether the status dot pulses. */
  live?: boolean
  watermark: string
  title: { lead: string; highlight: string }
  description: string
  /** Extra hint shown next to the status. */
  hint?: { label: string; tooltip: string }
}

export const homeContent: FallbackContent = {
  status: "Fallback mode",
  live: true,
  watermark: "FALLBACK",
  title: { lead: "Apps are", highlight: "available on request." },
  description:
    "Some of my projects are currently sleeping to save resources. If you were looking for something, just reach out.",
}

export const homeDraft: MailDraft = {
  subject: "Hey, I need access to an app",
}

export function getSleepingContent(appName: string): FallbackContent {
  return {
    status: "Sleeping",
    live: true,
    watermark: "SLEEPING",
    title: { lead: `${appName} is`, highlight: "available on request." },
    description:
      "This app is sleeping to save server resources. Drop me a message and I'll bring it back online for you.",
    hint: {
      label: "Usually back in < 5 mins",
      tooltip:
        "Servers spin down when idle to save energy. It takes a few minutes to boot them back up.",
    },
  }
}

export function getSleepingDraft(appName: string, path?: string): MailDraft {
  return {
    subject: `Can you bring ${appName} back online?`,
    body: [
      "Hi Sundaresan,",
      "",
      `I was trying to use ${appName}, could you bring it back online?`,
      path ? `I was looking for: ${path}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  }
}

export function getMovedContent(app: MovedApp): FallbackContent {
  return {
    status: "Moved",
    watermark: "MOVED",
    title: { lead: `${app.name} has moved`, highlight: `to ${app.newName}.` },
    description:
      "This address is no longer in use. Everything now lives at the new address below, so please update your bookmarks.",
  }
}

export const notFoundContent: FallbackContent = {
  status: "Not found",
  watermark: "404",
  title: { lead: "Nothing", highlight: "lives here." },
  description:
    "This address doesn't match any of my apps. Check the link, or reach out if you think something should be here.",
}

export const errorContent: FallbackContent = {
  status: "Error",
  watermark: "ERROR",
  title: { lead: "Something", highlight: "went wrong." },
  description:
    "An unexpected error stopped this page from loading. Try again, and if it keeps happening, let me know.",
}
