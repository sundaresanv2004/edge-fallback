import { HomeActions } from "@/components/fallback/actions/fallback-actions"
import { homeContent, homeDraft } from "@/components/fallback/fallback-content"
import { FallbackView } from "@/components/fallback/fallback-view"

export default function HomePage() {
  return (
    <FallbackView
      content={homeContent}
      actions={<HomeActions draft={homeDraft} />}
    />
  )
}
