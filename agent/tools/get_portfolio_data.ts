import { defineTool } from "eve/tools"
import { z } from "zod"

import { BLOG_POSTS } from "../../data/posts"
import {
  ACHIEVEMENTS,
  CURVE_MILESTONES,
  EXPERIENCES,
  PROJECTS,
  STACK_GROUPS,
} from "../../data/profile"
import { SITE_CONFIG } from "../../config/site"

export default defineTool({
  description:
    "Read structured, up-to-date data from Salman's portfolio for a specific topic (projects, experience, stack, achievements, curve, writing, or contact).",
  inputSchema: z.object({
    topic: z.enum([
      "projects",
      "experience",
      "stack",
      "achievements",
      "curve",
      "writing",
      "contact",
    ]),
  }),
  async execute({ topic }) {
    switch (topic) {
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
      case "writing":
        return {
          posts: BLOG_POSTS.map(({ slug, title, date, readingTime, summary }) => ({
            slug,
            url: `/writing/${slug}`,
            title,
            date,
            readingTime,
            summary,
          })),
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
