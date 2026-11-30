/**
 * Main page — one scrolling profile
 */

import { HeroSection } from "@/src/components/sections/hero";
import { ProjectsSection } from "@/src/components/sections/projects";
import { AboutSection } from "@/src/components/sections/about";
import { ExperienceSection } from "@/src/components/sections/experience";
import { SkillsSection } from "@/src/components/sections/skills";
import { EducationSection } from "@/src/components/sections/education";
import { CertificationsSection } from "@/src/components/sections/certifications";
import { ContactSection } from "@/src/components/sections/contact";

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </div>
  );
}
