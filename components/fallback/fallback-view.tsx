import { Backdrop } from "@/components/fallback/backdrop"
import type { FallbackContent } from "@/components/fallback/fallback-content"
import { StatusBadge } from "@/components/fallback/status-badge"
import { Watermark } from "@/components/fallback/watermark"
import { Reveal } from "@/components/shared/reveal"

interface FallbackViewProps {
  content: FallbackContent
  /** Optional row between the description and the actions. */
  detail?: React.ReactNode
  /** Buttons at the bottom of the page. */
  actions: React.ReactNode
}

/** Shared page shell for every fallback state (home, sleeping, moved). */
export function FallbackView({ content, detail, actions }: FallbackViewProps) {
  return (
    <>
      <Backdrop />

      <main className="relative flex min-h-dvh items-center overflow-hidden px-6 py-24 sm:px-12 md:px-24">
        <Watermark text={content.watermark} />

        <div className="relative z-10 flex w-full max-w-3xl flex-col items-start">
          <Reveal
            delay={100}
            className="mb-10 flex flex-wrap items-center gap-4"
          >
            <StatusBadge
              indicator={content.live ? "pulse" : "dot"}
              label={content.status}
            />
            {content.hint ? (
              <StatusBadge
                label={content.hint.label}
                title={content.hint.tooltip}
                className="cursor-help"
              />
            ) : null}
          </Reveal>

          <Reveal delay={200} className="mb-6">
            <h1 className="font-heading text-4xl tracking-tighter text-balance text-foreground sm:text-5xl md:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
              {content.title.lead}{" "}
              <span className="text-muted-foreground">
                {content.title.highlight}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={300} className="mb-10">
            <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {content.description}
            </p>
          </Reveal>

          {detail ? (
            <Reveal delay={350} className="mb-10 max-w-full">
              {detail}
            </Reveal>
          ) : null}

          <Reveal
            delay={400}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            {actions}
          </Reveal>
        </div>
      </main>
    </>
  )
}
