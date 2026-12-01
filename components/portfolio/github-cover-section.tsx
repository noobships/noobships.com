import { SkeletonSuspense } from "skullet/react"

import { getGitHubContributions } from "@/lib/github"
import { GitHubCover } from "@/components/portfolio/github-cover"

async function GitHubCoverLoader() {
  const data = await getGitHubContributions()
  return <GitHubCover data={data} />
}

function GitHubCoverSkeleton() {
  return (
    <div className="dot-grid screen-line-bottom px-4 pt-4 pb-10 sm:px-6 sm:pt-5 sm:pb-12">
      <div className="mb-3.5 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
        <span>github.com/noobships</span>
        <span>000 contributions / loading</span>
      </div>
      <div className="grid grid-cols-53 gap-[3px]">
        {Array.from({ length: 53 }).map((_, col) => (
          <div key={col} className="grid grid-rows-7 gap-[3px]">
            {Array.from({ length: 7 }).map((_, row) => (
              <div
                key={row}
                className="aspect-square w-full rounded-[2px] bg-foreground/[0.06]"
              />
            ))}
          </div>
        ))}
      </div>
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
