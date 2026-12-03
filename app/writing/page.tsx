import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { BLOG_POSTS } from "@/data/posts"
import { AskEveButton } from "@/components/ask-eve-button"
import { EditorialCover } from "@/components/editorial-cover"
import { PageTransition } from "@/components/page-transition"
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
    <PageTransition>
      <StructuredFrame
        sidebar={
          <div className="sticky top-[calc(var(--header-height)+2rem)] w-40 self-start xl:w-44">
            <Link
              href="/"
              transitionTypes={["nav-back"]}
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
            transitionTypes={["nav-back"]}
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
              <article
                key={post.slug}
                className="group relative flex flex-col gap-5 px-5 py-6 transition-colors hover:bg-accent/40 sm:flex-row sm:items-stretch sm:px-7"
              >
                <EditorialCover
                  lines={post.coverLines}
                  className="transition-colors group-hover:border-foreground/30"
                />

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 py-0.5">
                  <div className="space-y-1">
                    <h1 className="text-[18px] font-medium tracking-[-0.02em] text-foreground">
                      <Link
                        href={`/writing/${post.slug}`}
                        transitionTypes={["nav-forward"]}
                        className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4"
                      >
                        {post.title}
                      </Link>
                    </h1>
                    <p className="text-[13px] text-muted-foreground tabular-nums">
                      {post.date} · {post.readingTime}
                    </p>
                  </div>

                  <div className="relative z-10">
                    <AskEveButton
                      variant="ghost"
                      prompt={`Give me a crisp TL;DR summary and key takeaways of Salman's essay "${post.title}" (slug: ${post.slug}).`}
                    >
                      Ask Agent
                    </AskEveButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionBlock>
      </StructuredFrame>
    </PageTransition>
  )
}
