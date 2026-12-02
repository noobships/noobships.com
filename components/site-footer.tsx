import Link from "next/link"

import { SITE_CONFIG } from "@/config/site"

function SiteFooter() {
  return (
    <footer className="w-full border-t border-line">
      <div className="mx-auto flex w-full max-w-[768px] flex-col gap-3 border-x border-line px-5 pt-7 pb-28 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex items-center gap-2.5">
          <p className="font-medium text-foreground">{SITE_CONFIG.name}</p>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span className="text-[13px] text-muted-foreground">
            {SITE_CONFIG.handle}
          </span>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]"
        >
          <Link
            href="/writing"
            className="transition-colors hover:text-foreground"
          >
            Writing
          </Link>
          <a
            href="/llms.txt"
            className="font-mono text-xs transition-colors hover:text-foreground"
          >
            llms.txt
          </a>
          <a href="/rss" className="transition-colors hover:text-foreground">
            RSS
          </a>
          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            X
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
        </nav>
      </div>
    </footer>
  )
}

export { SiteFooter }
