const SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i

/** Top-level route names that can never be an app slug. */
const RESERVED_SLUGS = new Set(["moved"])

/** True for slugs that look like a subdomain/app name (`quick-drop`). */
export function isValidAppSlug(slug: string) {
  return SLUG_PATTERN.test(slug) && !RESERVED_SLUGS.has(slug.toLowerCase())
}

/** `quick-drop` → `Quick Drop` */
export function formatAppName(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ")
}

function safeDecode(segment: string) {
  try {
    return decodeURIComponent(segment)
  } catch {
    return segment
  }
}

/** Route segments → `/a/b` for display, or undefined when empty. */
export function toDisplayPath(segments: string[] = []) {
  if (segments.length === 0) return undefined
  return `/${segments.map(safeDecode).join("/")}`
}

/** Route segments → URL-safe `/a/b` to append to another origin. */
export function toUrlPath(segments: string[] = []) {
  return segments
    .map((segment) => `/${encodeURIComponent(safeDecode(segment))}`)
    .join("")
}
