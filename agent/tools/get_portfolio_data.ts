import { defineTool } from "eve/tools"
import { z } from "zod"

import { SITE_CONFIG } from "../../config/site"
import { BLOG_POSTS, getPostBySlug, type PostBlock } from "../../data/posts"
import {
  ACHIEVEMENTS,
  BIO_PARAGRAPHS,
  CURVE_MILESTONES,
  EXPERIENCES,
  PROJECTS,
  STACK_GROUPS,
  getProjectBySlug,
} from "../../data/profile"

function renderBlocks(blocks: readonly PostBlock[]) {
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

function serializePost(post: (typeof BLOG_POSTS)[number]) {
  return {
    slug: post.slug,
    url: `/writing/${post.slug}`,
    title: post.title,
    date: post.date,
    readingTime: post.readingTime,
    summary: post.summary,
    content: renderBlocks(post.blocks),
  }
}

function serializeProject(project: (typeof PROJECTS)[number]) {
  return {
    slug: project.id,
    url: `/projects/${project.id}`,
    name: project.name,
    tagline: project.tagline,
    description: project.description,
    year: project.year,
    role: project.role,
    readingTime: project.readingTime,
    highlight: project.highlight,
    metrics: project.metrics,
    tags: project.tags,
    links: project.links,
    content: renderBlocks(project.blocks),
  }
}

export default defineTool({
  description:
    "Read structured, up-to-date data from Salman's portfolio including full project breakdowns and blog post content for a specific topic (all, projects, project, experience, stack, achievements, curve, writing, essay, or contact).",
  inputSchema: z.object({
    topic: z.enum([
      "all",
      "projects",
      "project",
      "experience",
      "stack",
      "achievements",
      "curve",
      "writing",
      "essay",
      "contact",
    ]),
    slug: z
      .string()
      .optional()
      .describe(
        "Optional slug when topic is 'essay' (e.g. 'always-better-than-the-last') or 'project' (e.g. 'reacherx', 'shadcn-echarts', 'astra-2', 'ai-graphs')."
      ),
  }),
  async execute({ topic, slug }) {
    switch (topic) {
      case "all":
        return {
          profile: {
            name: SITE_CONFIG.name,
            handle: SITE_CONFIG.handle,
            role: SITE_CONFIG.role,
            tagline: SITE_CONFIG.tagline,
            location: SITE_CONFIG.location,
            bio: BIO_PARAGRAPHS,
            email: SITE_CONFIG.email,
            x: SITE_CONFIG.xUrl,
            github: SITE_CONFIG.githubUrl,
            linkedin: SITE_CONFIG.linkedinUrl,
          },
          projects: PROJECTS.map(serializeProject),
          experiences: EXPERIENCES,
          stack: STACK_GROUPS,
          achievements: ACHIEVEMENTS,
          milestones: CURVE_MILESTONES,
          posts: BLOG_POSTS.map(serializePost),
        }
      case "projects":
        return { projects: PROJECTS.map(serializeProject) }
      case "project": {
        const project = slug ? getProjectBySlug(slug) : PROJECTS[0]
        if (!project) {
          return {
            error: "Project not found",
            availableSlugs: PROJECTS.map((p) => p.id),
          }
        }
        return { project: serializeProject(project) }
      }
      case "experience":
        return { experiences: EXPERIENCES }
      case "stack":
        return { stack: STACK_GROUPS }
      case "achievements":
        return { achievements: ACHIEVEMENTS }
      case "curve":
        return { milestones: CURVE_MILESTONES }
      case "essay": {
        const post = slug ? getPostBySlug(slug) : BLOG_POSTS[0]
        if (!post) {
          return {
            error: "Post not found",
            availableSlugs: BLOG_POSTS.map((p) => p.slug),
          }
        }
        return { post: serializePost(post) }
      }
      case "writing":
        return {
          posts: BLOG_POSTS.map(serializePost),
        }
      case "contact":
        return {
          name: SITE_CONFIG.name,
          handle: SITE_CONFIG.handle,
          email: SITE_CONFIG.email,
          location: SITE_CONFIG.location,
          x: SITE_CONFIG.xUrl,
          github: SITE_CONFIG.githubUrl,
          linkedin: SITE_CONFIG.linkedinUrl,
        }
    }
  },
})
