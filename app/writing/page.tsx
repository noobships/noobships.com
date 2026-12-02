import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { BLOG_POSTS } from "@/data/posts"
import { EditorialCover } from "@/components/editorial-cover"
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
        </SectionHeader>

        <div className="divide-y divide-line">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="group flex flex-col gap-5 px-5 py-6 transition-colors hover:bg-accent/40 sm:flex-row sm:items-center sm:px-7"
            >
              <EditorialCover
                lines={post.coverLines}
                variant="thumbnail"
                className="transition-colors group-hover:border-foreground/30"
              />

              <div className="min-w-0 flex-1 space-y-2">
                <div className="space-y-0.5">
                  <h1 className="text-[17px] font-medium tracking-[-0.015em] text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                    {post.title}
                  </h1>
                  <p className="text-[13px] text-muted-foreground tabular-nums">
                    {post.date} · {post.readingTime}
                  </p>
                </div>
                <p className="text-[14.5px] leading-[1.68] text-muted-foreground">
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
