import Link from "next/link"

import { SITE_CONFIG } from "@/config/site"

function SiteFooter() {
  return (
    <footer className="w-full">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 border-x border-line px-4 pt-6 pb-24 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-foreground/80">
          {SITE_CONFIG.name}
        </p>
        <div className="flex items-center gap-4 text-xs">
          <Link
            href="/writing"
            className="transition-colors hover:text-foreground"
          >
            Writing
          </Link>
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
