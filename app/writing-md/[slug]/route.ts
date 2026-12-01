import { BLOG_POSTS } from "@/data/posts"
import { markdownResponse, renderPostMarkdown } from "@/lib/llms"

export const dynamic = "force-static"

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params
  const markdown = renderPostMarkdown(slug)
  if (!markdown) {
    return markdownResponse("# 404 — Not Found\n", 404)
  }
  return markdownResponse(markdown)
}
