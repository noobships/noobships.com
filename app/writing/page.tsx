import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { BLOG_POSTS } from "@/data/posts"
import { PageContainer, SectionHeading } from "@/components/rail-shell"

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on design engineering, product craft, and building AI-native software.",
}

export default function WritingIndexPage() {
  return (
    <PageContainer className="py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back</span>
      </Link>

      <div className="mt-8 space-y-8">
        <SectionHeading>Writing</SectionHeading>

        <div className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="group -mx-3 block rounded-xl px-3 py-3 transition-colors hover:bg-surface/80"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="text-lg font-semibold tracking-tight text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                  {post.title}
                </h1>
                <span className="font-mono text-xs text-muted-foreground">
                  {post.date}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-[1.68] text-foreground/80">
                {post.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </PageContainer>
  )
}
