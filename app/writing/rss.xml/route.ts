import { SITE_CONFIG } from "@/config/site"
import { BLOG_POSTS } from "@/data/posts"
import { absoluteUrl, getSiteUrl } from "@/lib/site-url"

export const dynamic = "force-static"

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;")
}

export function GET() {
  const siteUrl = getSiteUrl()
  const items = BLOG_POSTS.map((post) => {
    const link = absoluteUrl(`/writing/${post.slug}`)
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(post.summary)}</description>
      <pubDate>${new Date("2026-12-01T00:00:00Z").toUTCString()}</pubDate>
    </item>`
  }).join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_CONFIG.name} · Writing`)}</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(absoluteUrl("/writing/rss.xml"))}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  })
}
