import { absoluteUrl } from "@/lib/site-url"
import { JsonLd } from "@/components/json-ld"
import { ExperienceSection } from "@/components/portfolio/experience-section"
import { GitHubCoverSection } from "@/components/portfolio/github-cover-section"
import { ProfileHeader } from "@/components/portfolio/profile-header"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { RegistrySection } from "@/components/portfolio/registry-section"
import { StackAndAchievementsSection } from "@/components/portfolio/stack-achievements-section"
import { UpwardCurveSection } from "@/components/portfolio/upward-curve-section"
import { WritingSection } from "@/components/portfolio/writing-section"
import { RailContainer, RailDivider } from "@/components/rail-shell"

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
      <RailContainer>
        <GitHubCoverSection />
        <ProfileHeader />
        <RailDivider />

        <UpwardCurveSection />
        <RailDivider />

        <ProjectsSection />
        <RailDivider />

        <RegistrySection />
        <RailDivider />

        <WritingSection />
        <RailDivider />

        <ExperienceSection />
        <RailDivider />

        <StackAndAchievementsSection />
      </RailContainer>
    </>
  )
}
