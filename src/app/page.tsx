import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { LensSection } from "@/components/sections/lens-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Light Cream: Hero (Full Viewport) */}
      <HeroSection />

      {/* Light Cream: About */}
      <AboutSection />

      {/* Dark Ink: Projects (Pinned Full Viewport Scroller) */}
      <div className="section-ink w-full">
        <ProjectsSection />
      </div>

      {/* Light Cream: Skills (Pinned Circular Arc Scroller) */}
      <div className="w-full">
        <SkillsSection />
      </div>

      {/* Dark Ink: Experience (Pinned Card Stack Scroller) */}
      <div className="section-ink w-full">
        <ExperienceSection />
      </div>

      {/* Lens: Films (Ink, Pinned Horizontal Strip) & Photography (Cream, Grid) */}
      <LensSection />

      {/* Contact & Footer with Diagonal Cut Transition */}
      <ContactSection />
    </main>
  );
}
