export interface MovedApp {
  /** Old display name. */
  name: string
  /** New display name. */
  newName: string
  /** New base URL. The visitor's original path is appended to it. */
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
  // TODO: remove before launch — preview entry for /moved/old-test-app
  "old-test-app": {
    name: "Old Test App",
    newName: "Test App",
    newUrl: "https://example.com",
  },
}

export function getMovedApp(slug: string): MovedApp | undefined {
  return Object.hasOwn(movedApps, slug) ? movedApps[slug] : undefined
}
