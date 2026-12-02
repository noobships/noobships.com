import Link from "next/link"
import { BookOpen } from "lucide-react"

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
      </SectionHeader>

      <div className="divide-y divide-line">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group flex items-start gap-4 px-5 py-5 transition-colors hover:bg-accent/40 sm:px-7"
          >
            <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center border border-line bg-background">
              <BookOpen className="size-4 text-foreground" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                  {post.title}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {post.date} · {post.readingTime}
                </span>
              </div>
              <p className="mt-1.5 text-[15px] leading-[1.68] text-foreground/85">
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
