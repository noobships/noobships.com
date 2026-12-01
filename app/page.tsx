import { ExperienceSection } from "@/components/portfolio/experience-section"
import { GitHubCoverSection } from "@/components/portfolio/github-cover-section"
import { ProfileHeader } from "@/components/portfolio/profile-header"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { StackAndAchievementsSection } from "@/components/portfolio/stack-achievements-section"
import { UpwardCurveSection } from "@/components/portfolio/upward-curve-section"
import { WritingSection } from "@/components/portfolio/writing-section"
import { RailContainer, RailDivider } from "@/components/rail-shell"

export default function HomePage() {
  return (
    <RailContainer>
      <GitHubCoverSection />
      <ProfileHeader />
      <RailDivider />

      <UpwardCurveSection />
      <RailDivider />

      <ProjectsSection />
      <RailDivider />

      <WritingSection />
      <RailDivider />

      <ExperienceSection />
      <RailDivider />

      <StackAndAchievementsSection />
    </RailContainer>
  )
}
