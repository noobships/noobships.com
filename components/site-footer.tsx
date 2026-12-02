import Link from "next/link"

import { SITE_CONFIG } from "@/config/site"

function SiteFooter() {
  return (
    <footer className="w-full">
      <div className="mx-auto grid w-full max-w-[1020px] grid-cols-1 min-[920px]:grid-cols-[208px_1fr]">
        <div className="hidden border-s border-line min-[920px]:block" />
        <div className="flex flex-col gap-3 border-x border-line px-5 pt-6 pb-28 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-foreground/80">{SITE_CONFIG.name}</p>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <Link
              href="/writing"
              className="transition-colors hover:text-foreground"
            >
              Writing
            </Link>
            <a
              href="/llms.txt"
              className="font-mono transition-colors hover:text-foreground"
            >
              llms.txt
            </a>
            <a href="/rss" className="transition-colors hover:text-foreground">
              RSS
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { SiteFooter }
