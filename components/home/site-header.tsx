import Image from "next/image"

const PORTFOLIO_URL = "https://sundaresan.dev"

export function SiteHeader() {
  return (
    <header className="fixed top-5 left-5 z-50 sm:top-8 sm:left-8">
      <a
        href={PORTFOLIO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3"
      >
        <Image
          src="/images/profile.svg"
          alt="Sundaresan V"
          width={34}
          height={34}
          className="rounded-full transition-transform duration-500 group-hover:scale-110"
        />
        <span className="mt-0.5 font-mono text-[10px] leading-none font-medium tracking-widest text-muted-foreground uppercase transition-colors group-hover:text-foreground">
          Portfolio
        </span>
      </a>
    </header>
  )
}
