import {
  Bricolage_Grotesque,
  Geist_Mono,
  Space_Grotesk,
} from "next/font/google"

export const fontSans = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

export const fontHeading = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
  weight: ["800"],
})

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
})

export const fontVariables = [
  fontSans.variable,
  fontHeading.variable,
  fontMono.variable,
]
