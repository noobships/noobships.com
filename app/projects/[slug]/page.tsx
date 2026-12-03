import { ViewTransition } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

import { SITE_CONFIG } from "@/config/site"
import { PROJECTS, getProjectBySlug } from "@/data/profile"
import { absoluteUrl } from "@/lib/site-url"
import { ArticleBlocks, slugifyHeading } from "@/components/article-blocks"
import { AskEveButton } from "@/components/ask-eve-button"
import { MarkdownIcon, getStackItemIcon } from "@/components/brand-icons"
import { JsonLd } from "@/components/json-ld"
import { PageTransition } from "@/components/page-transition"
import { ProjectMark } from "@/components/portfolio/project-mark"
import { StructuredFrame } from "@/components/rail-shell"
import { TableOfContents, type TocItem } from "@/components/table-of-contents"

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
      <PageTransition>
        <StructuredFrame
          sidebar={
            <div className="sticky top-[calc(var(--header-height)+2rem)] w-40 space-y-6 self-start xl:w-44">
              <Link
                href="/#projects"
                transitionTypes={["nav-back"]}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                <span>Projects</span>
              </Link>
              <TableOfContents
                key={project.id}
                items={tocItems}
                size="article"
                className="static w-full"
              />
            </div>
          }
        >
          <div className="border-b border-line px-5 py-3 min-[1160px]:hidden sm:px-7">
            <Link
              href="/#projects"
              transitionTypes={["nav-back"]}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              <span>Projects</span>
            </Link>
          </div>

          <article id="top" className="flex-1">
            <header className="border-b border-line pt-8 pb-7 sm:pt-11 sm:pb-9">
              <div className="mb-5 flex flex-col items-center gap-3">
                <ViewTransition
                  name={`project-mark-${project.id}`}
                  share="morph"
                  default="none"
                >
                  <ProjectMark id={project.id} className="size-10" />
                </ViewTransition>
                <p className="text-center text-[13px] text-muted-foreground tabular-nums">
                  {project.year} · {project.readingTime}
                </p>
              </div>

              <div className="border-y border-dashed border-line px-5 py-7 text-center sm:px-8 sm:py-9">
                <h1 className="text-[clamp(2.1rem,6vw,3.5rem)] font-medium tracking-[-0.048em] leading-[1.04] text-foreground">
                  {project.name}
                </h1>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 px-5 sm:px-7">
                <AskEveButton
                  prompt={`Give me a crisp breakdown and key highlights of this project ("${project.name}").`}
                >
                  Ask Agent
                </AskEveButton>
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1 rounded-full border border-line bg-transparent px-3.5 text-[12.5px] font-medium text-foreground transition-colors hover:border-foreground/40"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                ))}
                <a
                  href={`/projects/${project.id}.md`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-transparent px-3.5 text-[12.5px] font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                >
                  <MarkdownIcon className="size-4" />
                  <span>Markdown</span>
                </a>
              </div>
            </header>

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
              transitionTypes={["nav-back"]}
              className="link-underline text-muted-foreground hover:text-foreground"
            >
              Back to portfolio
            </Link>
            {nextProject && nextProject.id !== project.id ? (
              <Link
                href={`/projects/${nextProject.id}`}
                transitionTypes={["nav-forward"]}
                className="link-underline font-medium text-foreground"
              >
                Next: {nextProject.name}
              </Link>
            ) : null}
          </div>
        </StructuredFrame>
      </PageTransition>
    </>
  )
}
