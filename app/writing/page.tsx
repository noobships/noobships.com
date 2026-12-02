import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { BLOG_POSTS } from "@/data/posts"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
  StructuredFrame,
} from "@/components/rail-shell"

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on design engineering, product craft, and building AI-native software.",
}

export default function WritingIndexPage() {
  return (
    <StructuredFrame
      sidebar={
        <div className="sticky top-[calc(var(--header-height)+2rem)] w-40 self-start xl:w-44">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Portfolio</span>
          </Link>
        </div>
      }
    >
      <div className="border-b border-line px-5 py-3 min-[1160px]:hidden sm:px-7">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Portfolio</span>
        </Link>
      </div>

      <SectionBlock>
        <SectionHeader>
          <SectionTitle>Writing</SectionTitle>
          <span className="text-[13px] font-medium text-muted-foreground tabular-nums">
            {BLOG_POSTS.length} {BLOG_POSTS.length === 1 ? "essay" : "essays"}
          </span>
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
                  <h1 className="text-[18px] font-semibold tracking-[-0.02em] text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                    {post.title}
                  </h1>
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
    </StructuredFrame>
  )
}
