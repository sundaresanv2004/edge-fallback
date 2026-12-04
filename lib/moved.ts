import "server-only"

import { formatAppName, toUrlPath } from "@/lib/apps"

/**
 * A move described by the redirect rule itself, e.g.
 * `/moved/slides/deck?to=learning.example.com&name=Learning`.
 */
export interface Move {
  /** Old display name. */
  name: string
  /** New display name. */
  newName: string
  /** Full destination URL, including the visitor's original path. */
  destination: string
  /** Destination without the protocol, for display. */
  display: string
}

type SearchParams = Record<string, string | string[] | undefined>

// Plain words only: blocks crafted links from putting arbitrary text on the page.
const NAME_PATTERN = /^[\p{L}\p{N}][\p{L}\p{N} .&'-]{0,39}$/u

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

function readName(value: string | string[] | undefined) {
  const name = first(value)?.trim()
  return name && NAME_PATTERN.test(name) ? name : undefined
}

/**
 * Domains moved apps may point to, from `MOVED_ALLOWED_DOMAINS`
 * (comma-separated, e.g. `example.com,example.org`). A domain also allows its
 * subdomains. Kept out of the code so the public repo holds no domains.
 */
function getAllowedDomains() {
  return (process.env.MOVED_ALLOWED_DOMAINS ?? "")
    .split(",")
    .map((domain) => domain.trim().toLowerCase().replace(/^\.+/, ""))
    .filter(Boolean)
}

function isAllowedHost(hostname: string) {
  return getAllowedDomains().some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
  )
}

/** Parses `to` (a host or https URL) into an allowed https origin. */
function readDestinationOrigin(value: string | string[] | undefined) {
  const raw = first(value)?.trim()
  if (!raw) return undefined

  let url: URL
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
  } catch {
    return undefined
  }

  if (url.protocol !== "https:" || url.username || url.password) {
    return undefined
  }
  return isAllowedHost(url.hostname) ? url.origin : undefined
}

/**
 * Builds the move from the route and query string. Returns undefined — and the
 * page 404s — unless `to` points to an allowed domain.
 */
export function resolveMove(
  app: string,
  path: string[] | undefined,
  searchParams: SearchParams
): Move | undefined {
  const origin = readDestinationOrigin(searchParams.to)
  if (!origin) return undefined

  const destination = new URL(toUrlPath(path), origin).toString()
  const hostLabel = new URL(origin).hostname.split(".")[0]

  return {
    name: readName(searchParams.from) ?? formatAppName(app),
    newName: readName(searchParams.name) ?? formatAppName(hostLabel),
    destination,
    display: destination.replace(/^https:\/\//, "").replace(/\/$/, ""),
  }
}
