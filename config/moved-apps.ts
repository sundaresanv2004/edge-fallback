export interface MovedApp {
  /** Old display name. */
  name: string
  /** New display name. */
  newName: string
  /** New origin, e.g. `https://new.example.com`. The original path is appended. */
  newUrl: string
}

/**
 * Apps that changed address, keyed by their old slug.
 *
 * The new URL lives here, not in the incoming request, so nobody can craft a
 * link that uses this site to send visitors somewhere else.
 */
export const movedApps: Record<string, MovedApp> = {
  slides: {
    name: "Slides",
    newName: "Learning",
    newUrl: "https://learning.sundaresan.dev",
  },
}

export function getMovedApp(slug: string): MovedApp | undefined {
  const key = slug.toLowerCase()
  return Object.hasOwn(movedApps, key) ? movedApps[key] : undefined
}
