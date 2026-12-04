"use client"

import { useEffect } from "react"
import { HashIcon, RotateCwIcon } from "lucide-react"

import { LinkButton } from "@/components/fallback/actions/link-button"
import { DetailRow } from "@/components/fallback/detail-row"
import { errorContent } from "@/components/fallback/fallback-content"
import { FallbackView } from "@/components/fallback/fallback-view"
import { Button } from "@/components/ui/button"

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  // Server errors carry a digest that matches the server logs.
  const digest =
    error instanceof Error
      ? (error as Error & { digest?: string }).digest
      : undefined

  return (
    <FallbackView
      content={errorContent}
      detail={
        digest ? (
          <DetailRow icon={HashIcon} label="Reference">
            {digest}
          </DetailRow>
        ) : null
      }
      actions={
        <>
          <Button size="lg" onClick={() => retry()}>
            <RotateCwIcon data-icon="inline-start" />
            Try again
          </Button>
          <LinkButton
            href="/"
            variant="ghost"
            className="text-muted-foreground"
          >
            Go home
          </LinkButton>
        </>
      }
    />
  )
}
