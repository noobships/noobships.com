import Link from "next/link"

import { SITE_CONFIG } from "@/config/site"

function SiteFooter() {
  return (
    <footer className="w-full">
      <div className="mx-auto flex w-full max-w-[700px] flex-col gap-3 border-t border-line px-5 pt-8 pb-28 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-foreground/75">{SITE_CONFIG.name}</p>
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
    </footer>
  )
}

export { SiteFooter }
