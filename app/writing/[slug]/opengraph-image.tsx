import { ImageResponse } from "next/og"

import { SITE_CONFIG } from "@/config/site"
import { getPostBySlug } from "@/data/posts"

export const alt = "Essay by Muhammad Salman Farooq"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function PostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          padding: "64px 72px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#a3a3a3",
          }}
        >
          <span>{`${SITE_CONFIG.handle} / writing`}</span>
          <span>{post ? `${post.date} · ${post.readingTime}` : ""}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {post?.title ?? SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#bdbdbd",
              lineHeight: 1.45,
            }}
          >
            {post?.summary ?? SITE_CONFIG.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: 24,
            fontSize: 20,
            color: "#a3a3a3",
          }}
        >
          <span>{SITE_CONFIG.name}</span>
          <span>{SITE_CONFIG.role}</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
