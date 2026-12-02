import Link from "next/link"

import { BLOG_POSTS } from "@/data/posts"
import { EditorialSection, SectionHeading } from "@/components/rail-shell"

function WritingSection() {
  return (
    <EditorialSection id="writing" className="space-y-7">
      <SectionHeading>Writing</SectionHeading>

      <div className="space-y-6">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group -mx-3 block rounded-xl px-3 py-3 transition-colors hover:bg-surface/80"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                {post.title}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {post.date}
              </span>
            </div>
            <p className="mt-1.5 text-[15px] leading-[1.65] text-foreground/80">
              {post.summary}
            </p>
          </Link>
        ))}
      </div>
    </EditorialSection>
  )
}

export { WritingSection }
