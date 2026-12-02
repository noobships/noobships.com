import type { MetadataRoute } from "next"

import { BLOG_POSTS } from "@/data/posts"
import { PROJECTS } from "@/data/profile"
import { absoluteUrl } from "@/lib/site-url"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/writing"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/llms.txt"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ]

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: absoluteUrl(`/projects/${project.id}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }))

  const postRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: absoluteUrl(`/writing/${post.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  return [...staticRoutes, ...projectRoutes, ...postRoutes]
}
