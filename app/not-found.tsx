import type { Metadata } from "next"

import { NotFoundActions } from "@/components/fallback/actions/fallback-actions"
import { notFoundContent } from "@/components/fallback/fallback-content"
import { FallbackView } from "@/components/fallback/fallback-view"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <FallbackView content={notFoundContent} actions={<NotFoundActions />} />
  )
}
