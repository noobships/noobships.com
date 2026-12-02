import { SkeletonSuspense } from "skullet/react"

import { getGitHubContributions } from "@/lib/github"
import { GitHubCover } from "@/components/portfolio/github-cover"

async function GitHubCoverLoader() {
  const data = await getGitHubContributions()
  return <GitHubCover data={data} />
}

function GitHubCoverSkeleton() {
  return (
    <div className="pt-4 pb-8">
      <div className="h-[148px] w-full animate-pulse rounded-xl bg-surface/80 ring-1 ring-border/70" />
    </div>
  )
}

function GitHubCoverSection() {
  return (
    <SkeletonSuspense
      id="github-cover"
      label="Loading GitHub contributions cover"
      skeleton={<GitHubCoverSkeleton />}
    >
      <GitHubCoverLoader />
    </SkeletonSuspense>
  )
}

export { GitHubCoverSection }
