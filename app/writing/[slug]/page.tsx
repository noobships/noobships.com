import * as React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { SITE_CONFIG } from "@/config/site"
import { BLOG_POSTS, getPostBySlug } from "@/data/posts"
import { absoluteUrl } from "@/lib/site-url"
import { ArticleBlocks, slugifyHeading } from "@/components/article-blocks"
import { AskEveButton } from "@/components/ask-eve-button"
import { MarkdownIcon } from "@/components/brand-icons"
import { JsonLd } from "@/components/json-ld"
import { PageTransition } from "@/components/page-transition"
import { StructuredFrame } from "@/components/rail-shell"
import { TableOfContents, type TocItem } from "@/components/table-of-contents"

interface PostPageProps {
  params: Promise<{ slug: string }>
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
      <PageTransition>
        <StructuredFrame
          sidebar={
            <div className="sticky top-[calc(var(--header-height)+2rem)] w-40 space-y-6 self-start xl:w-44">
              <Link
                href="/writing"
                transitionTypes={["nav-back"]}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                <span>Writing</span>
              </Link>
              <TableOfContents
                key={post.slug}
                items={tocItems}
                size="article"
                className="static w-full"
              />
            </div>
          }
        >
          <div className="border-b border-line px-5 py-3 min-[1160px]:hidden sm:px-7">
            <Link
              href="/writing"
              transitionTypes={["nav-back"]}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              <span>Writing</span>
            </Link>
          </div>

          <article id="top" className="flex-1">
            <header className="border-b border-line pt-8 pb-7 sm:pt-11 sm:pb-9">
              <p className="mb-5 text-center text-[13px] text-muted-foreground tabular-nums">
                {post.date} · {post.readingTime}
              </p>

              <div className="border-y border-dashed border-line px-5 py-7 text-center sm:px-8 sm:py-9">
                <h1 className="text-[clamp(2rem,5.8vw,3.35rem)] font-medium tracking-[-0.048em] leading-[1.04] text-foreground">
                  {post.coverLines.map((line, index) => (
                    <React.Fragment key={index}>
                      {index > 0 ? <br /> : null}
                      {line}
                    </React.Fragment>
                  ))}
                </h1>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 px-5 sm:px-7">
                <AskEveButton
                  prompt={`Give me a crisp TL;DR summary and key takeaways of this essay ("${post.title}").`}
                >
                  Ask Agent
                </AskEveButton>
                <a
                  href={`/writing/${post.slug}.md`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-transparent px-3.5 text-[12.5px] font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                >
                  <MarkdownIcon className="size-4" />
                  <span>Markdown</span>
                </a>
              </div>
            </header>

            <ArticleBlocks blocks={post.blocks} />
          </article>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-5 text-sm sm:px-7">
            <span className="text-muted-foreground">
              Written by{" "}
              <span className="font-medium text-foreground">
                {SITE_CONFIG.name}
              </span>
            </span>
            <Link
              href="/"
              transitionTypes={["nav-back"]}
              className="link-underline font-medium text-foreground"
            >
              Back to portfolio
            </Link>
          </div>
        </StructuredFrame>
      </PageTransition>
    </>
  )
}
