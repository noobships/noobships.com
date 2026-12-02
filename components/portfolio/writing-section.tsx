import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { BLOG_POSTS } from "@/data/posts"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

function WritingSection() {
  return (
    <SectionBlock id="writing">
      <SectionHeader>
        <SectionTitle>Writing</SectionTitle>
        <Link
          href="/writing"
          className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>All essays</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </SectionHeader>

      <div className="divide-y divide-line">
        {BLOG_POSTS.map((post, index) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group flex items-start gap-4 px-5 py-6 transition-colors hover:bg-accent/40 sm:px-7"
          >
            <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-background font-mono text-[13px] font-medium text-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                  {post.title}
                </h3>
                <span className="text-[13px] font-medium text-muted-foreground tabular-nums">
                  {post.date} · {post.readingTime}
                </span>
              </div>
              <p className="text-[15px] leading-[1.68] text-foreground/80">
                {post.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </SectionBlock>
  )
}

export { WritingSection }
