import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

import { SITE_CONFIG } from "@/config/site"
import { PROJECTS, getProjectBySlug } from "@/data/profile"
import { absoluteUrl } from "@/lib/site-url"
import { ArticleBlocks, slugifyHeading } from "@/components/article-blocks"
import { AskEveButton } from "@/components/ask-eve-button"
import { getStackItemIcon } from "@/components/brand-icons"
import { EditorialCover } from "@/components/editorial-cover"
import { JsonLd } from "@/components/json-ld"
import { ProjectMark } from "@/components/portfolio/project-mark"
import { StructuredFrame } from "@/components/rail-shell"
import {
  MobileTocBar,
  TableOfContents,
  type TocItem,
} from "@/components/table-of-contents"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  return {
    title: project.name,
    description: project.tagline,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      type: "article",
      title: project.name,
      description: project.tagline,
      url: `/projects/${project.id}`,
      authors: [SITE_CONFIG.name],
    },
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const currentIndex = PROJECTS.findIndex((item) => item.id === project.id)
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length]

  const tocItems: TocItem[] = [
    { id: "top", label: project.name },
    ...project.blocks
      .filter((block) => block.type === "h2" && block.text)
      .map((block) => ({
        id: slugifyHeading(block.text ?? ""),
        label: block.text ?? "",
      })),
    { id: "stack", label: "Stack" },
  ]

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: project.name,
    description: project.description,
    url: absoluteUrl(`/projects/${project.id}`),
    author: { "@id": `${absoluteUrl("/")}#person` },
    publisher: { "@id": `${absoluteUrl("/")}#person` },
  }

  return (
    <>
      <JsonLd data={projectJsonLd} />
      <StructuredFrame
        sidebar={
          <div className="sticky top-[calc(var(--header-height)+2rem)] w-40 space-y-6 self-start xl:w-44">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              <span>Projects</span>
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
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Projects</span>
          </Link>
        </div>

        <article id="top" className="flex-1">
          <header className="space-y-4 border-b border-line px-5 py-8 sm:px-7 sm:py-10">
            <div className="flex items-start gap-3.5">
              <ProjectMark
                id={project.id}
                grayscaleHover={false}
                className="mt-1 size-10"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <h1 className="text-[28px] font-medium tracking-[-0.03em] leading-[1.12] text-foreground sm:text-[36px]">
                  {project.name}
                </h1>
                <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
                  {project.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[13px] text-muted-foreground tabular-nums">
              <span>
                {project.year} · {project.readingTime}
              </span>

              <div className="flex flex-wrap items-center gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-0.5 font-medium text-foreground"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                ))}
                <AskEveButton
                  prompt={`Give me a crisp breakdown and key highlights of Salman's project "${project.name}" (slug: ${project.id}).`}
                >
                  Summarize with AI
                </AskEveButton>
                <a
                  href={`/projects/${project.id}.md`}
                  className="link-underline font-mono text-xs text-muted-foreground hover:text-foreground"
                >
                  .md
                </a>
              </div>
            </div>
          </header>

          <EditorialCover lines={project.coverLines} variant="hero" />

          <ArticleBlocks blocks={project.blocks} />

          <section
            id="stack"
            className="border-t border-line px-5 py-6 sm:px-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] text-muted-foreground">
                {project.role}
              </p>
              <ul className="flex flex-wrap items-center gap-1.5">
                {project.tags.map((tag) => {
                  const Icon = getStackItemIcon(tag)
                  return (
                    <li
                      key={tag}
                      className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-background px-2.5 text-[13px] text-foreground"
                    >
                      {Icon ? (
                        <Icon className="size-3.5 shrink-0 text-muted-foreground" />
                      ) : null}
                      <span>{tag}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        </article>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-5 text-sm sm:px-7">
          <Link
            href="/#projects"
            className="link-underline text-muted-foreground hover:text-foreground"
          >
            Back to portfolio
          </Link>
          {nextProject && nextProject.id !== project.id ? (
            <Link
              href={`/projects/${nextProject.id}`}
              className="link-underline font-medium text-foreground"
            >
              Next: {nextProject.name}
            </Link>
          ) : null}
        </div>
      </StructuredFrame>
    </>
  )
}
