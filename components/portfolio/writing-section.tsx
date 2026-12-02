import Link from "next/link"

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
            className="group block space-y-2 px-5 py-6 transition-colors hover:bg-accent/40 sm:px-7"
          >
            <div className="space-y-0.5">
              <h3 className="text-[16px] font-medium tracking-[-0.015em] text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                {post.title}
              </h3>
              <p className="text-[13px] text-muted-foreground tabular-nums">
                {post.date} · {post.readingTime}
              </p>
            </div>
            <p className="text-[14.5px] leading-[1.68] text-muted-foreground">
              {post.summary}
            </p>
          </Link>
        ))}
      </div>
    </SectionBlock>
  )
}

export { WritingSection }
