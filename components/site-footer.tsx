import Link from "next/link"

import { SITE_CONFIG } from "@/config/site"

function SiteFooter() {
  return (
    <footer className="w-full border-t border-line">
      <div className="mx-auto w-full max-w-[768px] border-x border-line">
        <div className="grid grid-cols-1 divide-y divide-line border-b border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="space-y-1.5 px-5 py-5 sm:px-6">
            <p className="text-[12.5px] text-muted-foreground">Built by</p>
            <p className="text-[14px] font-medium text-foreground">
              {SITE_CONFIG.name}
            </p>
            <p className="text-[13px] text-muted-foreground">
              {SITE_CONFIG.location}
            </p>
          </div>

          <div className="space-y-1.5 px-5 py-5 sm:px-6">
            <p className="text-[12.5px] text-muted-foreground">Index</p>
            <nav
              aria-label="Site index"
              className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13.5px] text-foreground"
            >
              <Link href="/writing" className="link-underline w-fit">
                Writing
              </Link>
              <a href="/rss" className="link-underline w-fit">
                RSS
              </a>
              <a
                href="/llms.txt"
                className="link-underline w-fit font-mono text-[13px]"
              >
                llms.txt
              </a>
              <a
                href="https://github.com/noobships/noobships.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit"
              >
                Source
              </a>
            </nav>
          </div>

          <div className="space-y-1.5 px-5 py-5 sm:px-6">
            <p className="text-[12.5px] text-muted-foreground">Elsewhere</p>
            <nav
              aria-label="Social links"
              className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13.5px] text-foreground"
            >
              <a
                href={SITE_CONFIG.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit"
              >
                X
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="link-underline w-fit"
              >
                Email
              </a>
            </nav>
          </div>
        </div>

        <div className="select-none overflow-hidden px-5 pt-8 pb-24 sm:px-7 sm:pt-10">
          <p
            aria-hidden="true"
            className="text-center text-[clamp(3.6rem,13.5vw,7.4rem)] font-medium tracking-[-0.055em] leading-[0.86] text-foreground/[0.07] transition-colors duration-300 hover:text-foreground/[0.12]"
          >
            {SITE_CONFIG.handle}
          </p>
        </div>
      </div>
    </footer>
  )
}

export { SiteFooter }
