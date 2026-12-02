import { ImageResponse } from "next/og"

import { SITE_CONFIG } from "@/config/site"

export const alt = `${SITE_CONFIG.name} · ${SITE_CONFIG.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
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
          border: "1px solid #262626",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#a3a3a3",
          }}
        >
          <span>{SITE_CONFIG.handle}</span>
          <span>{SITE_CONFIG.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#d4d4d4",
              lineHeight: 1.35,
            }}
          >
            {`${SITE_CONFIG.role} · ${SITE_CONFIG.tagline}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid #262626",
            paddingTop: 28,
          }}
        >
          <div style={{ fontSize: 20, color: "#a3a3a3" }}>
            ReacherX (Convex OSS) · shadcn-echarts · Azure AI Engineer
          </div>
          <svg width="160" height="44" viewBox="0 0 160 44" fill="none">
            <path
              d="M4 38 C 36 34, 64 26, 96 18 C 120 12, 138 8, 154 6"
              stroke="#fafafa"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="154" cy="6" r="4.5" fill="#fafafa" />
          </svg>
        </div>
      </div>
    ),
    { ...size }
  )
}
