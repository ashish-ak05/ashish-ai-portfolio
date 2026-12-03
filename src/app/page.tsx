import { ArchitectureShowcase } from "@/components/ArchitectureShowcase";
import { AboutMe } from "@/components/portfolio/AboutMe";
import { BentoGridSection as BentoOverview } from "@/components/portfolio/BentoGridSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { LeadershipAndContact } from "@/components/portfolio/LeadershipAndContact";
import { Navbar } from "@/components/portfolio/Navbar";
import { PortfolioShell } from "@/components/portfolio/PortfolioShell";
import { SkillsSection } from "@/components/portfolio/SkillsAndLeadershipSection";

export default function HomePage() {
  return (
    <PortfolioShell>
      <div className="relative flex min-h-screen flex-1 flex-col text-foreground">
        <Navbar />

        <main>
          <HeroSection />
          <AboutMe />
          <BentoOverview />
          <ArchitectureShowcase />
          <ExperienceSection />
          <SkillsSection />
        </main>

        <LeadershipAndContact />
      </div>
    </PortfolioShell>
  );
}
