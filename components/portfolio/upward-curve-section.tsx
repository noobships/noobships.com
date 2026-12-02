import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SectionBlock } from "@/components/rail-shell"

function UpwardCurveSection() {
  return (
    <SectionBlock id="curve">
      <div className="py-12 sm:py-16">
        <div className="border-y border-dashed border-line px-5 py-8 sm:px-7 sm:py-11">
          <h2 className="text-center text-[clamp(2.35rem,7vw,4.25rem)] font-medium tracking-[-0.045em] leading-[1.03] text-foreground">
            Always better
            <br />
            than the last.
          </h2>
        </div>

        <div className="mt-6 flex justify-center px-5 sm:px-7">
          <Link
            href="/writing/always-better-than-the-last"
            className="link-underline inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Read the essay</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </SectionBlock>
  )
}

export { UpwardCurveSection }
