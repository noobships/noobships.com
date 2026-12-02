import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, BookOpen } from "lucide-react"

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
        <div className="sticky top-[calc(var(--header-height)+2rem)]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Portfolio</span>
          </Link>
        </div>
      }
    >
      <div className="border-b border-line px-5 py-3 lg:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Portfolio</span>
        </Link>
      </div>

      <SectionBlock>
        <SectionHeader>
          <SectionTitle>Writing</SectionTitle>
        </SectionHeader>

        <div className="divide-y divide-line">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="group flex items-start gap-4 px-5 py-6 transition-colors hover:bg-accent/40 sm:px-7"
            >
              <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center border border-line bg-background">
                <BookOpen className="size-4 text-foreground" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h1 className="text-lg font-semibold tracking-tight text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                    {post.title}
                  </h1>
                  <span className="font-mono text-xs text-muted-foreground">
                    {post.date} · {post.readingTime}
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-[1.68] text-foreground/85">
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
