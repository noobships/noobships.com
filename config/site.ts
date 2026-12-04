function env(value: string | undefined, fallback: string): string {
  return value?.trim() || fallback
}

function getShortTimezoneLabel(timeZone: string): string {
  if (timeZone === "Asia/Karachi") return "PKT"
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "short",
    }).formatToParts(new Date())
    return parts.find((part) => part.type === "timeZoneName")?.value ?? ""
  } catch {
    return ""
  }
}

const githubUsername = env(process.env.NEXT_PUBLIC_GITHUB_USERNAME, "noobships")
const name = env(
  process.env.NEXT_PUBLIC_SITE_NAME,
  "Muhammad Salman Farooq"
)
const shortName = env(
  process.env.NEXT_PUBLIC_SITE_SHORT_NAME,
  process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Salman Farooq"
)
const handle = env(process.env.NEXT_PUBLIC_SITE_HANDLE, githubUsername)
const linkedinHandle = env(
  process.env.NEXT_PUBLIC_LINKEDIN_HANDLE,
  githubUsername
)
const xHandleClean = env(
  process.env.NEXT_PUBLIC_X_HANDLE,
  "reacherXfounder"
).replace(/^@/, "")
const timezone = env(process.env.NEXT_PUBLIC_SITE_TIMEZONE, "Asia/Karachi")
const timezoneLabel = env(
  process.env.NEXT_PUBLIC_SITE_TIMEZONE_LABEL,
  getShortTimezoneLabel(timezone)
)

export const SITE_CONFIG = {
  name,
  shortName,
  handle,
  role: env(process.env.NEXT_PUBLIC_SITE_ROLE, "Product Designer & Engineer"),
  tagline: env(
    process.env.NEXT_PUBLIC_SITE_TAGLINE,
    "Always better than the last."
  ),
  description: env(
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
    "Product designer and engineer with 4+ years taking software from early concepts and design systems to production code and AI agents."
  ),
  githubUsername,
  githubAvatarUrl: `https://github.com/${githubUsername}.png?size=400`,
  githubUrl: `https://github.com/${githubUsername}`,
  repoUrl: env(
    process.env.NEXT_PUBLIC_REPO_URL,
    "https://github.com/noobships/noobships.com"
  ),
  linkedinUrl: `https://linkedin.com/in/${linkedinHandle}`,
  xUrl: `https://x.com/${xHandleClean}`,
  xHandle: `@${xHandleClean}`,
  email: env(process.env.NEXT_PUBLIC_SITE_EMAIL, "creativecoder.crco@gmail.com"),
  location: env(process.env.NEXT_PUBLIC_SITE_LOCATION, "Karachi, Pakistan"),
  timezone,
  timezoneLabel,
  nav: [
    { label: "Projects", href: "/#projects" },
    { label: "Writing", href: "/writing" },
    { label: "Experience", href: "/#experience" },
  ],
} as const
