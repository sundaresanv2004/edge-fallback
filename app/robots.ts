import type { MetadataRoute } from "next"

// This site only exists for redirected traffic; keep it out of search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  }
}
