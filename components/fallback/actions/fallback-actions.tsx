import { ArrowRightIcon, ArrowUpRightIcon, MailIcon } from "lucide-react"

import { EmailButton } from "@/components/fallback/actions/email-button"
import { LinkButton } from "@/components/fallback/actions/link-button"
import type { MovedApp } from "@/config/moved-apps"
import { siteConfig } from "@/config/site"
import type { MailDraft } from "@/lib/mailto"

const nudgeRight =
  "transition-transform duration-300 group-hover/button:translate-x-1"
const nudgeUpRight =
  "transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"

export function HomeActions({ draft }: { draft: MailDraft }) {
  return (
    <>
      <LinkButton href={siteConfig.links.contact} external>
        Get in touch
        <ArrowUpRightIcon data-icon="inline-end" className={nudgeUpRight} />
      </LinkButton>
      <EmailButton
        draft={draft}
        variant="ghost"
        className="text-muted-foreground"
      >
        <MailIcon data-icon="inline-start" />
        Email directly
      </EmailButton>
    </>
  )
}

export function SleepingActions({ draft }: { draft: MailDraft }) {
  return (
    <>
      <EmailButton draft={draft}>
        Request access
        <ArrowRightIcon data-icon="inline-end" className={nudgeRight} />
      </EmailButton>
      <LinkButton
        href={siteConfig.links.contact}
        external
        variant="ghost"
        className="text-muted-foreground"
      >
        <ArrowUpRightIcon data-icon="inline-start" className={nudgeUpRight} />
        Contact directly
      </LinkButton>
    </>
  )
}

export function MovedActions({
  app,
  destination,
}: {
  app: MovedApp
  destination: string
}) {
  return (
    <>
      <LinkButton href={destination}>
        Go to {app.newName}
        <ArrowRightIcon data-icon="inline-end" className={nudgeRight} />
      </LinkButton>
      <LinkButton
        href={siteConfig.links.contact}
        external
        variant="ghost"
        className="text-muted-foreground"
      >
        <ArrowUpRightIcon data-icon="inline-start" className={nudgeUpRight} />
        Something missing?
      </LinkButton>
    </>
  )
}

export function NotFoundActions() {
  return (
    <>
      <LinkButton href="/">
        Go home
        <ArrowRightIcon data-icon="inline-end" className={nudgeRight} />
      </LinkButton>
      <LinkButton
        href={siteConfig.links.contact}
        external
        variant="ghost"
        className="text-muted-foreground"
      >
        <ArrowUpRightIcon data-icon="inline-start" className={nudgeUpRight} />
        Get in touch
      </LinkButton>
    </>
  )
}
