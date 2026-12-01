"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { BLOG_POSTS } from "@/data/posts"
import { Panel, PanelHeader, PanelTitle } from "@/components/rail-shell"
import { useAppSound } from "@/components/sound-provider"

function WritingSection() {
  const { play } = useAppSound()

  return (
    <Panel id="writing">
      <PanelHeader>
        <PanelTitle>Writing</PanelTitle>
        <Link
          href="/writing"
          onClick={() => play("click")}
          className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>All posts</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </PanelHeader>

      <div className="divide-y divide-line">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            onClick={() => play("click")}
            className="group block px-4 py-5 transition-colors hover:bg-surface/70 sm:px-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4 sm:text-[17px]">
                {post.title}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {post.date} · {post.readingTime}
              </span>
            </div>
            <p className="mt-2 text-[15px] leading-[1.65] text-foreground/80">
              {post.summary}
            </p>
          </Link>
        ))}
      </div>
    </Panel>
  )
}

export { WritingSection }
