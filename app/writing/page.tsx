import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { BLOG_POSTS } from "@/data/posts"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  RailContainer,
} from "@/components/rail-shell"

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on design engineering, product craft, and building AI-native software.",
}

export default function WritingIndexPage() {
  return (
    <RailContainer>
      <div className="screen-line-bottom px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Home</span>
        </Link>
      </div>

      <Panel>
        <PanelHeader>
          <PanelTitle>Writing</PanelTitle>
        </PanelHeader>

        <div className="divide-y divide-line">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="group block px-4 py-6 transition-colors hover:bg-surface/70 sm:px-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-semibold tracking-tight text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                  {post.title}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {post.date} · {post.readingTime}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-[1.68] text-foreground/80">
                {post.summary}
              </p>
            </Link>
          ))}
        </div>
      </Panel>
    </RailContainer>
  )
}
