import type { Metadata } from "next"
import { ClockIcon } from "lucide-react"
import { notFound } from "next/navigation"

import { SleepingActions } from "@/components/fallback/actions/fallback-actions"
import { DetailRow } from "@/components/fallback/detail-row"
import {
  getSleepingContent,
  getSleepingDraft,
} from "@/components/fallback/fallback-content"
import { FallbackView } from "@/components/fallback/fallback-view"
import { formatAppName, isValidAppSlug, toDisplayPath } from "@/lib/apps"

export async function generateMetadata({
  params,
}: PageProps<"/[app]/[[...path]]">): Promise<Metadata> {
  const { app } = await params
  if (!isValidAppSlug(app)) notFound()
  return { title: `${formatAppName(app)} is sleeping` }
}

/** `/<app>/<path>` — the app is paused and available on request. */
export default async function SleepingPage({
  params,
}: PageProps<"/[app]/[[...path]]">) {
  const { app, path } = await params
  if (!isValidAppSlug(app)) notFound()

  const appName = formatAppName(app)
  const displayPath = toDisplayPath(path)

  return (
    <FallbackView
      content={getSleepingContent(appName)}
      detail={
        displayPath ? (
          <DetailRow icon={ClockIcon} label="Path">
            {displayPath}
          </DetailRow>
        ) : null
      }
      actions={
        <SleepingActions draft={getSleepingDraft(appName, displayPath)} />
      }
    />
  )
}
