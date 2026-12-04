"use client"

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ClockIcon,
  MailIcon,
} from "lucide-react"

import { StatusBadge } from "@/components/home/status-badge"
import { Button } from "@/components/ui/button"

interface FallbackPageProps {
  appName?: string
  originalPath?: string
}

// Assembled at runtime so the address is never in the served HTML.
const getEmailAddress = () => ["contact", "sundaresan.dev"].join("@")
const CONTACT_URL = "https://sundaresan.dev/contact"

function openMail(subject?: string, body?: string) {
  const params = new URLSearchParams()
  if (subject) params.set("subject", subject)
  if (body) params.set("body", body)
  const query = params.toString().replace(/\+/g, "%20")
  window.location.href = `mailto:${getEmailAddress()}${query ? `?${query}` : ""}`
}

export function FallbackPage({ appName, originalPath }: FallbackPageProps) {
  const isSpecificApp = Boolean(appName)

  const description = isSpecificApp
    ? "This app is sleeping to save server resources. Drop me a message and I'll bring it back online for you."
    : "Some of my projects are currently sleeping to save resources. If you were looking for something, just reach out."

  const requestAccess = () =>
    openMail(
      `Can you bring ${appName} back online?`,
      [
        "Hi Sundaresan,",
        "",
        `I was trying to use ${appName}, could you bring it back online?`,
        originalPath ? `I was looking for: ${originalPath}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    )

  return (
    <>
      <Backdrop />

      <main className="relative flex min-h-dvh items-center overflow-hidden px-6 py-24 sm:px-12 md:px-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[5%] bottom-12 animate-slide-in-watermark font-heading text-[18vw] leading-none tracking-tighter text-transparent select-none [-webkit-text-stroke:2px_var(--foreground)]"
        >
          {isSpecificApp ? "SLEEPING" : "FALLBACK"}
        </div>

        <div className="relative z-10 flex w-full max-w-3xl flex-col items-start">
          <div
            className="mb-10 flex animate-spring-up flex-wrap items-center gap-4"
            style={{ animationDelay: "100ms" }}
          >
            <StatusBadge
              live
              label={isSpecificApp ? "Sleeping" : "Fallback mode"}
            />
            {isSpecificApp ? (
              <StatusBadge
                label="Usually back in < 5 mins"
                title="Servers spin down when idle to save energy. It takes a few minutes to boot them back up."
                className="cursor-help"
              />
            ) : null}
          </div>

          <h1
            className="mb-6 animate-spring-up font-heading text-4xl tracking-tighter text-balance text-foreground sm:text-5xl md:text-6xl lg:text-[4.5rem] lg:leading-[1.05]"
            style={{ animationDelay: "200ms" }}
          >
            {isSpecificApp ? `${appName} is` : "Apps are"}{" "}
            <span className="text-muted-foreground">available on request.</span>
          </h1>

          <p
            className="mb-10 max-w-xl animate-spring-up text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
            style={{ animationDelay: "300ms" }}
          >
            {description}
          </p>

          {originalPath ? (
            <div
              className="mb-10 flex max-w-full animate-spring-up items-center gap-3 border-l-2 border-border pl-4 text-sm text-muted-foreground"
              style={{ animationDelay: "350ms" }}
            >
              <ClockIcon className="size-4 shrink-0" />
              <span className="truncate">Path: {originalPath}</span>
            </div>
          ) : null}

          <div
            className="flex w-full animate-spring-up flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            style={{ animationDelay: "400ms" }}
          >
            {isSpecificApp ? (
              <>
                <Button size="lg" onClick={requestAccess} className="group">
                  Request access
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  nativeButton={false}
                  render={
                    <a
                      href={CONTACT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="group text-muted-foreground"
                >
                  <ArrowUpRightIcon
                    data-icon="inline-start"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  Contact directly
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  nativeButton={false}
                  render={
                    <a
                      href={CONTACT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="group"
                >
                  Get in touch
                  <ArrowUpRightIcon
                    data-icon="inline-end"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={() => openMail()}
                  className="text-muted-foreground"
                >
                  <MailIcon data-icon="inline-start" />
                  Email directly
                </Button>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  )
}

function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div
        className="absolute inset-0 z-10 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute -top-[20%] -left-[10%] size-[50vw] rounded-full bg-foreground/5 blur-[120px]" />
    </div>
  )
}
