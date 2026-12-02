import { defineTool } from "eve/tools"
import { z } from "zod"

import { BLOG_POSTS } from "../../data/posts"
import { PROJECTS } from "../../data/profile"

const STATIC_ROUTES: Record<string, string> = {
  "/": "Portfolio home",
  "/#overview": "Overview section",
  "/#projects": "Projects section",
  "/#writing": "Writing section",
  "/#experience": "Experience section",
  "/#stack": "Stack section",
  "/#recognition": "Recognition section",
  "/writing": "Writing index",
}

function getAllowedRoutes(): Record<string, string> {
  const routes: Record<string, string> = { ...STATIC_ROUTES }
  for (const post of BLOG_POSTS) {
    routes[`/writing/${post.slug}`] = post.title
  }
  for (const project of PROJECTS) {
    routes[`/projects/${project.id}`] = `${project.name} breakdown`
  }
  return routes
}

export default defineTool({
  description:
    "Navigate the visitor to any internal page or section on noobships.com: homepage sections ('/#projects', '/#writing', '/#experience', '/#stack', '/#recognition'), the writing index ('/writing'), any blog post detail page ('/writing/<slug>'), or any project breakdown page ('/projects/<slug>'). Never use for external URLs.",
  inputSchema: z.object({
    path: z
      .string()
      .describe(
        "Internal path starting with '/' (e.g. '/writing/always-better-than-the-last', '/projects/reacherx', '/writing', '/#experience')."
      ),
    label: z
      .string()
      .optional()
      .describe("Short human-readable title of the destination."),
  }),
  async execute({ path, label }) {
    const normalized = path.trim()
    const allowed = getAllowedRoutes()

    if (!(normalized in allowed)) {
      return {
        navigated: false,
        error: `Unknown internal route "${normalized}".`,
        validPaths: Object.keys(allowed),
      }
    }

    return {
      navigated: true,
      path: normalized,
      label: label?.trim() || allowed[normalized],
    }
  },
})
