import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { SITE_CONFIG } from "@/config/site"
import { BLOG_POSTS, getPostBySlug } from "@/data/posts"
import { absoluteUrl } from "@/lib/site-url"
import { AskEveButton } from "@/components/ask-eve-button"
import { JsonLd } from "@/components/json-ld"
import { StructuredFrame } from "@/components/rail-shell"
import {
  MobileTocBar,
  TableOfContents,
  type TocItem,
} from "@/components/table-of-contents"

interface PostPageProps {
  params: Promise<{ slug: string }>
}

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/writing/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `/writing/${post.slug}`,
      authors: [SITE_CONFIG.name],
    },
  }
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const tocItems: TocItem[] = [
    { id: "top", label: post.title },
    ...post.blocks
      .filter((block) => block.type === "h2" && block.text)
      .map((block) => ({
        id: slugifyHeading(block.text ?? ""),
        label: block.text ?? "",
      })),
  ]

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    url: absoluteUrl(`/writing/${post.slug}`),
    author: { "@id": `${absoluteUrl("/")}#person` },
    publisher: { "@id": `${absoluteUrl("/")}#person` },
  }

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <StructuredFrame
        sidebar={
          <div className="sticky top-[calc(var(--header-height)+2rem)] w-40 space-y-6 self-start xl:w-44">
            <Link
              href="/writing"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              <span>Writing</span>
            </Link>
            <TableOfContents
              items={tocItems}
              size="article"
              className="static w-full"
            />
          </div>
        }
      >
        <MobileTocBar items={tocItems} />

        <div className="border-b border-line px-5 py-3 min-[1160px]:hidden sm:px-7">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Writing</span>
          </Link>
        </div>

        <article id="top" className="flex-1">
          <header className="space-y-4 border-b border-line px-5 py-8 sm:px-7 sm:py-10">
            <div className="space-y-3">
              <h1 className="text-[28px] font-medium tracking-[-0.03em] leading-[1.12] text-foreground sm:text-[36px]">
                {post.title}
              </h1>
              <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
                {post.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[13px] text-muted-foreground tabular-nums">
              <span>
                {post.date} · {post.readingTime}
              </span>

              <div className="flex items-center gap-4">
                <AskEveButton
                  prompt={`Give me a crisp TL;DR summary and key takeaways of Salman's essay "${post.title}" (slug: ${post.slug}).`}
                >
                  Summarize with AI
                </AskEveButton>
                <a
                  href={`/writing/${post.slug}.md`}
                  className="link-underline font-mono text-xs text-muted-foreground hover:text-foreground"
                >
                  .md
                </a>
              </div>
            </div>
          </header>

          <div className="space-y-5 px-5 py-8 text-[15.5px] leading-[1.78] text-foreground/85 sm:px-7 sm:py-10">
            {post.blocks.map((block, index) => {
              if (block.type === "h2" && block.text) {
                return (
                  <h2
                    key={index}
                    id={slugifyHeading(block.text)}
                    className="pt-5 text-[21px] font-medium tracking-[-0.025em] text-foreground sm:text-[23px]"
                  >
                    {block.text}
                  </h2>
                )
              }

              if (block.type === "quote") {
                return (
                  <blockquote
                    key={index}
                    className="my-6 border-s-2 border-foreground ps-4 text-[17.5px] font-medium tracking-[-0.015em] leading-[1.55] text-foreground"
                  >
                    {block.text}
                  </blockquote>
                )
              }

              if (block.type === "list" && block.items) {
                return (
                  <ul
                    key={index}
                    className="space-y-2.5 ps-1 text-muted-foreground"
                  >
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.75 size-1.5 shrink-0 rounded-full bg-foreground/60"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )
              }

              return <p key={index}>{block.text}</p>
            })}
          </div>
        </article>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-5 text-sm sm:px-7">
          <span className="text-muted-foreground">
            Written by{" "}
            <span className="font-medium text-foreground">
              {SITE_CONFIG.name}
            </span>
          </span>
          <Link href="/" className="link-underline font-medium text-foreground">
            Back to portfolio
          </Link>
        </div>
      </StructuredFrame>
    </>
  )
}
