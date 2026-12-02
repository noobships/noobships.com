import type { NextConfig } from "next"
import { withEve } from "eve/next"

const acceptsMarkdown = {
  type: "header" as const,
  key: "accept",
  value: "(?<accept>.*text/markdown.*)",
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "github.com",
      },
    ],
  },
  compiler:
    process.env.NODE_ENV === "production"
      ? {
          removeConsole: {
            exclude: ["error"],
          },
        }
      : undefined,
  async redirects() {
    return [
      {
        source: "/llms-full.txt",
        destination: "/llms.txt",
        permanent: true,
      },
      {
        source: "/index.md",
        destination: "/llms.txt",
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return {
      // beforeFiles ensures Accept: text/markdown negotiation runs before SSG pages on Vercel
      beforeFiles: [
        {
          source: "/",
          destination: "/llms.txt",
          has: [acceptsMarkdown],
        },
        {
          source: "/projects/:slug.md",
          destination: "/projects-md/:slug",
        },
        {
          source: "/projects/:slug",
          destination: "/projects-md/:slug",
          has: [acceptsMarkdown],
        },
        {
          source: "/writing",
          destination: "/writing.md",
          has: [acceptsMarkdown],
        },
        {
          source: "/writing/:slug.md",
          destination: "/writing-md/:slug",
        },
        {
          source: "/writing/:slug",
          destination: "/writing-md/:slug",
          has: [acceptsMarkdown],
        },
      ],
      afterFiles: [
        {
          source: "/rss",
          destination: "/writing/rss.xml",
        },
      ],
    }
  },
}

export default withEve(nextConfig)
