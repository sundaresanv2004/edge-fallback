import type { Metadata } from "next"
import { LinkIcon } from "lucide-react"
import { notFound } from "next/navigation"

import { MovedActions } from "@/components/fallback/actions/fallback-actions"
import { DetailRow } from "@/components/fallback/detail-row"
import { getMovedContent } from "@/components/fallback/fallback-content"
import { FallbackView } from "@/components/fallback/fallback-view"
import { getMovedApp } from "@/config/moved-apps"
import { toUrlPath } from "@/lib/apps"

export async function generateMetadata({
  params,
}: PageProps<"/moved/[app]/[[...path]]">): Promise<Metadata> {
  const { app } = await params
  const moved = getMovedApp(app)
  if (!moved) notFound()
  return { title: `${moved.name} has moved to ${moved.newName}` }
}

/** `/moved/<app>/<path>` — the app has a new address. */
export default async function MovedPage({
  params,
}: PageProps<"/moved/[app]/[[...path]]">) {
  const { app, path } = await params
  const moved = getMovedApp(app)
  if (!moved) notFound()

  const destination = new URL(toUrlPath(path), moved.newUrl).toString()
  const display = destination.replace(/^https?:\/\//, "").replace(/\/$/, "")

  return (
    <FallbackView
      content={getMovedContent(moved)}
      detail={
        <DetailRow icon={LinkIcon} label="New address">
          {display}
        </DetailRow>
      }
      actions={<MovedActions app={moved} destination={destination} />}
    />
  )
}
