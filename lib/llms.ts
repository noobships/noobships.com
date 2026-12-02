import { SITE_CONFIG } from "@/config/site"
import { BLOG_POSTS, getPostBySlug, type PostBlock } from "@/data/posts"
import {
  ACHIEVEMENTS,
  BIO_PARAGRAPHS,
  CURVE_MILESTONES,
  EXPERIENCES,
  PROJECTS,
  STACK_GROUPS,
  getProjectBySlug,
} from "@/data/profile"
import { absoluteUrl } from "@/lib/site-url"

function renderBlocksMarkdown(blocks: readonly PostBlock[]): string {
  return blocks
    .map((block) => {
      if (block.type === "h2") return `## ${block.text}`
      if (block.type === "quote") return `> ${block.text}`
      if (block.type === "list" && block.items) {
        return block.items.map((item) => `- ${item}`).join("\n")
      }
      return block.text ?? ""
    })
    .join("\n\n")
}

export function markdownResponse(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "index, follow",
    },
  })
}

export function renderLlmsIndex(): string {
  const projectLinks = PROJECTS.map(
    (project) =>
      `- [${project.name}](${absoluteUrl(`/projects/${project.id}.md`)}): ${project.tagline}`
  ).join("\n")

  const postLinks = BLOG_POSTS.map(
    (post) =>
      `- [${post.title}](${absoluteUrl(`/writing/${post.slug}.md`)}): ${post.summary}`
  ).join("\n")

  return `# ${SITE_CONFIG.name} (${SITE_CONFIG.handle})

> ${SITE_CONFIG.role}. ${SITE_CONFIG.tagline}
> ${SITE_CONFIG.description}

## Quick Facts

- Location: ${SITE_CONFIG.location}
- X (Twitter): ${SITE_CONFIG.xUrl} (${SITE_CONFIG.xHandle})
- GitHub: ${SITE_CONFIG.githubUrl}
- LinkedIn: ${SITE_CONFIG.linkedinUrl}
- Email: ${SITE_CONFIG.email}
- Highlights: Founder of ReacherX (Convex Open Source Program), Creator of shadcn-echarts (~300 weekly npm downloads), Microsoft Certified: Azure AI Engineer Associate.

## Agent-Readable Endpoints

- [About & Core Principle](${absoluteUrl("/about.md")}): Bio, philosophy, stack, achievements, and career trajectory.
- [Projects](${absoluteUrl("/projects.md")}): Shipped products and open-source work (ReacherX, shadcn-echarts, Astra 2.0, AI Graphs).
- [Experience](${absoluteUrl("/experience.md")}): Full career history across ReacherX, ImagineArt (formerly Vyro, including Chatly), GYB Commerce, and DNDEV.
- [Writing Index](${absoluteUrl("/writing.md")}): All essays and technical writing.
- [RSS Feed](${absoluteUrl("/rss")}): Subscribe to new writing.

## Project Breakdowns

${projectLinks}

## Writing

${postLinks}
`
}

export function renderAboutMarkdown(): string {
  const curveLines = CURVE_MILESTONES.map(
    (m) => `- **${m.period}: ${m.title}** (${m.org}): ${m.summary}`
  ).join("\n")

  const stackLines = STACK_GROUPS.map(
    (group) => `- **${group.label}:** ${group.items.join(", ")}`
  ).join("\n")

  const achievementLines = ACHIEVEMENTS.map(
    (a) => `- **${a.title}** (${a.issuer}, ${a.period}): ${a.detail}`
  ).join("\n")

  return `# ${SITE_CONFIG.name} (${SITE_CONFIG.handle})

${SITE_CONFIG.role} based in ${SITE_CONFIG.location}.

${BIO_PARAGRAPHS.join("\n\n")}

## Contact

- Email: ${SITE_CONFIG.email}
- X (Twitter): ${SITE_CONFIG.xUrl}
- GitHub: ${SITE_CONFIG.githubUrl}
- LinkedIn: ${SITE_CONFIG.linkedinUrl}

## Always Better Than the Last (Trajectory)

${curveLines}

## Tech Stack

${stackLines}

## Recognition & Education

${achievementLines}
`
}

export function renderProjectsMarkdown(): string {
  const sections = PROJECTS.map((project) => {
    const links = project.links
      .map((l) => `[${l.label}](${l.href})`)
      .join(" · ")
    const metrics = [project.highlight, ...project.metrics]
      .filter(Boolean)
      .join(" · ")

    return [
      `## ${project.name} (${project.year})`,
      "",
      `**${project.tagline}**`,
      "",
      project.description,
      "",
      metrics ? `- Highlights: ${metrics}` : null,
      `- Stack: ${project.tags.join(", ")}`,
      links ? `- Links: ${links}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n")
  }).join("\n\n")

  return `# Projects (${SITE_CONFIG.name})\n\n${sections}\n`
}

export function renderExperienceMarkdown(): string {
  const sections = EXPERIENCES.map((company) => {
    const roles = company.roles
      .map((role) => {
        const bullets = role.highlights.map((b) => `- ${b}`).join("\n")
        return `### ${role.title} (${role.period} · ${role.type})\n\n${bullets}`
      })
      .join("\n\n")

    return `## ${company.company} (${company.period} · ${company.location})\n\n${roles}`
  }).join("\n\n")

  return `# Experience (${SITE_CONFIG.name})\n\n${sections}\n`
}

export function renderWritingIndexMarkdown(): string {
  const list = BLOG_POSTS.map(
    (post) =>
      `## [${post.title}](${absoluteUrl(`/writing/${post.slug}.md`)})\n\n- Date: ${post.date}\n- Reading time: ${post.readingTime}\n- Summary: ${post.summary}`
  ).join("\n\n")

  return `# Writing (${SITE_CONFIG.name})\n\n${list}\n`
}

export function renderProjectMarkdown(slug: string): string | null {
  const project = getProjectBySlug(slug)
  if (!project) return null

  const links = project.links
    .map((l) => `[${l.label}](${l.href})`)
    .join(" · ")
  const body = renderBlocksMarkdown(project.blocks)

  return `# ${project.name}

By ${SITE_CONFIG.name} (${SITE_CONFIG.handle}) · ${project.role} · ${project.year} · ${project.readingTime}
Canonical: ${absoluteUrl(`/projects/${project.id}`)}
${links ? `Links: ${links}\n` : ""}Stack: ${project.tags.join(", ")}

> ${project.tagline}

${body}
`
}

export function renderPostMarkdown(slug: string): string | null {
  const post = getPostBySlug(slug)
  if (!post) return null

  const body = renderBlocksMarkdown(post.blocks)

  return `# ${post.title}

By ${SITE_CONFIG.name} (${SITE_CONFIG.handle}) · ${post.date} · ${post.readingTime}
Canonical: ${absoluteUrl(`/writing/${post.slug}`)}

> ${post.summary}

${body}
`
}
