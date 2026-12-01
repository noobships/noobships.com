import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { SITE_CONFIG } from "@/config/site"
import { BLOG_POSTS, getPostBySlug } from "@/data/posts"
import { absoluteUrl } from "@/lib/site-url"
import { JsonLd } from "@/components/json-ld"
import { RailContainer, RailDivider } from "@/components/rail-shell"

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
      <RailContainer>
        <div className="screen-line-bottom flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Writing</span>
          </Link>
          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span>
              {post.date} · {post.readingTime}
            </span>
            <a
              href={`/writing/${post.slug}.md`}
              className="link-underline text-foreground"
            >
              .md
            </a>
          </div>
        </div>

        <article>
          <header className="screen-line-bottom space-y-3 px-4 py-8 sm:px-6 sm:py-10">
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
              {post.title}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              {post.summary}
            </p>
          </header>

          <div className="space-y-5 px-4 py-8 text-base leading-[1.78] text-foreground/90 sm:px-6 sm:py-10">
            {post.blocks.map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={index}
                    className="pt-4 text-xl font-semibold tracking-[-0.02em] text-foreground"
                  >
                    {block.text}
                  </h2>
                )
              }

              if (block.type === "quote") {
                return (
                  <blockquote
                    key={index}
                    className="my-6 border-s-2 border-foreground ps-4 text-lg font-medium tracking-tight text-foreground"
                  >
                    {block.text}
                  </blockquote>
                )
              }

              if (block.type === "list" && block.items) {
                return (
                  <ul key={index} className="space-y-2.5 ps-1">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.75 size-1.5 shrink-0 rounded-full bg-foreground"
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

        <RailDivider />

        <div className="screen-line-bottom flex flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm sm:px-6">
          <span className="text-muted-foreground">
            Written by{" "}
            <span className="text-foreground">{SITE_CONFIG.name}</span>
          </span>
          <Link href="/" className="link-underline font-medium text-foreground">
            Back to portfolio
          </Link>
        </div>
      </RailContainer>
    </>
  )
}
