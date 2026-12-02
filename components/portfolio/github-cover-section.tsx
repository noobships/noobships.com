import { SkeletonSuspense } from "skullet/react"

import { getGitHubContributions } from "@/lib/github"
import { GitHubCover } from "@/components/portfolio/github-cover"

async function GitHubCoverLoader() {
  const data = await getGitHubContributions()
  return <GitHubCover data={data} />
}

function GitHubCoverSkeleton() {
  return (
    <div
      id="overview"
      className="border-b border-line bg-background px-5 pt-5 pb-12 sm:px-7 sm:pt-6 sm:pb-14"
    >
      <div className="h-[118px] w-full animate-pulse bg-foreground/[0.04]" />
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
