import { absoluteUrl } from "@/lib/site-url"
import { JsonLd } from "@/components/json-ld"
import { ExperienceSection } from "@/components/portfolio/experience-section"
import { GitHubCoverSection } from "@/components/portfolio/github-cover-section"
import { ProfileHeader } from "@/components/portfolio/profile-header"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { StackAndAchievementsSection } from "@/components/portfolio/stack-achievements-section"
import { UpwardCurveSection } from "@/components/portfolio/upward-curve-section"
import { WritingSection } from "@/components/portfolio/writing-section"
import { SectionDivider, StructuredFrame } from "@/components/rail-shell"
import {
  MobileTocBar,
  TableOfContents,
  type TocItem,
} from "@/components/table-of-contents"

const HOME_TOC: readonly TocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "curve", label: "Principle" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "recognition", label: "Recognition" },
]

export default function HomePage() {
  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    url: absoluteUrl("/"),
    mainEntity: { "@id": `${absoluteUrl("/")}#person` },
  }

  return (
    <>
      <JsonLd data={profilePageJsonLd} />
      <StructuredFrame
        sidebar={<TableOfContents items={HOME_TOC} size="home" />}
      >
        <MobileTocBar items={HOME_TOC} />
        <GitHubCoverSection />
        <ProfileHeader />
        <SectionDivider />
        <UpwardCurveSection />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <WritingSection />
        <SectionDivider />
        <ExperienceSection />
        <SectionDivider />
        <StackAndAchievementsSection />
      </StructuredFrame>
    </>
  )
}
