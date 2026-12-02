import { PROJECTS } from "@/data/profile"
import { markdownResponse, renderProjectMarkdown } from "@/lib/llms"

export const dynamic = "force-static"

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }))
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params
  const markdown = renderProjectMarkdown(slug)
  if (!markdown) {
    return markdownResponse("# 404 Not Found\n", 404)
  }
  return markdownResponse(markdown)
}
