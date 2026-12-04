export const siteConfig = {
  name: "Edge Fallback",
  title: "Application Available on Request",
  description:
    "Some applications are paused when they are not in active use. Request access and they can be restored when needed.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  author: {
    name: "Sundaresan V",
    url: "https://sundaresan.dev",
    avatar: "/images/profile.svg",
  },
  links: {
    portfolio: "https://sundaresan.dev",
    contact: "https://sundaresan.dev/contact",
  },
  // Split so the address never appears as one string in the bundle.
  email: { user: "contact", domain: "sundaresan.dev" },
  icon: "/images/icon.png",
  themeColor: "#09090b",
} as const

export type SiteConfig = typeof siteConfig
