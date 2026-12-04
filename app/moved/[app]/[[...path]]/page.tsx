import type { Metadata } from "next"
import { LinkIcon } from "lucide-react"
import { notFound } from "next/navigation"

import { MovedActions } from "@/components/fallback/actions/fallback-actions"
import { DetailRow } from "@/components/fallback/detail-row"
import { getMovedContent } from "@/components/fallback/fallback-content"
import { FallbackView } from "@/components/fallback/fallback-view"
import { isValidAppSlug } from "@/lib/apps"
import { resolveMove } from "@/lib/moved"

type Props = PageProps<"/moved/[app]/[[...path]]">

async function getMove({ params, searchParams }: Props) {
  const { app, path } = await params
  const move = isValidAppSlug(app)
    ? resolveMove(app, path, await searchParams)
    : undefined
  if (!move) notFound()
  return move
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const move = await getMove(props)
  return { title: `${move.name} has moved to ${move.newName}` }
}

/**
 * `/moved/<app>/<path>?to=<host>&name=<New name>&from=<Old name>`
 * The app has a new address; `to` must be in MOVED_ALLOWED_DOMAINS.
 */
export default async function MovedPage(props: Props) {
  const move = await getMove(props)

  return (
    <FallbackView
      content={getMovedContent(move)}
      detail={
        <DetailRow icon={LinkIcon} label="New address">
          {move.display}
        </DetailRow>
      }
      actions={
        <MovedActions newName={move.newName} destination={move.destination} />
      }
    />
  )
}
