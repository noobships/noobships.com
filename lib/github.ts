import "server-only"

import { SITE_CONFIG } from "@/config/site"

export interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface GitHubContributionsData {
  username: string
  total: number
  currentStreak: number
  longestStreak: number
  peakDay: ContributionDay | null
  days: ContributionDay[]
}

interface RawContributionsResponse {
  total?: Record<string, number>
  contributions?: ContributionDay[]
}

const CONTRIBUTIONS_API_BASE =
  process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL ??
  "https://github-contributions-api.jogruber.de/v4"

function computeStreaks(days: ContributionDay[]) {
  let longest = 0
  let running = 0
  let peak: ContributionDay | null = null

  for (const day of days) {
    if (day.count > 0) {
      running += 1
      if (running > longest) longest = running
    } else {
      running = 0
    }
    if (!peak || day.count > peak.count) {
      peak = day
    }
  }

  // Compute current streak walking backwards from the most recent day
  let current = 0
  for (let i = days.length - 1; i >= 0; i -= 1) {
    const day = days[i]
    if (day.count > 0) {
      current += 1
    } else if (i === days.length - 1) {
      // Allow today to have 0 commits so far without breaking yesterday's streak
      continue
    } else {
      break
    }
  }

  return { currentStreak: current, longestStreak: longest, peakDay: peak }
}

export async function getGitHubContributions(
  username: string = SITE_CONFIG.githubUsername
): Promise<GitHubContributionsData> {
  try {
    const response = await fetch(
      `${CONTRIBUTIONS_API_BASE}/${encodeURIComponent(username)}?y=last`,
      {
        next: { revalidate: 21600 }, // 6-hour ISR cache ($0 cost)
      }
    )

    if (!response.ok) {
      return {
        username,
        total: 0,
        currentStreak: 0,
        longestStreak: 0,
        peakDay: null,
        days: [],
      }
    }

    const payload = (await response.json()) as RawContributionsResponse
    const days = payload.contributions ?? []
    const total =
      payload.total?.lastYear ??
      days.reduce((sum, item) => sum + item.count, 0)
    const { currentStreak, longestStreak, peakDay } = computeStreaks(days)

    return {
      username,
      total,
      currentStreak,
      longestStreak,
      peakDay,
      days,
    }
  } catch {
    return {
      username,
      total: 0,
      currentStreak: 0,
      longestStreak: 0,
      peakDay: null,
      days: [],
    }
  }
}
