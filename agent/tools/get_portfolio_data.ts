import { defineTool } from "eve/tools"
import { z } from "zod"

import { SITE_CONFIG } from "../../config/site"
import { BLOG_POSTS, getPostBySlug } from "../../data/posts"
import {
  ACHIEVEMENTS,
  BIO_PARAGRAPHS,
  CURVE_MILESTONES,
  EXPERIENCES,
  PROJECTS,
  STACK_GROUPS,
} from "../../data/profile"

function renderPostBody(post: (typeof BLOG_POSTS)[number]) {
  return post.blocks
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
    content: renderPostBody(post),
  }
}

export default defineTool({
  description:
    "Read structured, up-to-date data from Salman's portfolio including full blog post content for a specific topic (all, projects, experience, stack, achievements, curve, writing, essay, or contact).",
  inputSchema: z.object({
    topic: z.enum([
      "all",
      "projects",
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
        "Optional blog post slug when topic is 'essay' (e.g. 'always-better-than-the-last')."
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
          projects: PROJECTS,
          experiences: EXPERIENCES,
          stack: STACK_GROUPS,
          achievements: ACHIEVEMENTS,
          milestones: CURVE_MILESTONES,
          posts: BLOG_POSTS.map(serializePost),
        }
      case "projects":
        return { projects: PROJECTS }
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
