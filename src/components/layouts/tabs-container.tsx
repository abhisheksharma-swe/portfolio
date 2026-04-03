"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/src/components/sections/hero";
import { AboutSection } from "@/src/components/sections/about";
import { SkillsSection } from "@/src/components/sections/skills";
import { ProjectsSection } from "@/src/components/sections/projects";
import { ExperienceSection } from "@/src/components/sections/experience";
import { AchievementsSection } from "@/src/components/sections/achievements";
import { EducationSection } from "@/src/components/sections/education";
import { MoreSection } from "@/src/components/sections/more";
import { ContactSection } from "@/src/components/sections/contact";

export type TabId = "hero" | "about" | "skills" | "projects" | "experience" | "achievements" | "education" | "more" | "contact";

export const TAB_CONFIG = [
  { id: "hero" as TabId, label: "Home", component: HeroSection },
  { id: "about" as TabId, label: "About", component: AboutSection },
  { id: "skills" as TabId, label: "Skills", component: SkillsSection },
  { id: "projects" as TabId, label: "Projects", component: ProjectsSection },
  { id: "experience" as TabId, label: "Experience", component: ExperienceSection },
  { id: "achievements" as TabId, label: "Achievements", component: AchievementsSection },
  { id: "education" as TabId, label: "Education", component: EducationSection },
  { id: "more" as TabId, label: "More", component: MoreSection },
  { id: "contact" as TabId, label: "Contact", component: ContactSection },
];

interface TabsContainerProps {
  onTabChange?: (tabId: TabId) => void;
}

export function TabsContainer({ onTabChange }: TabsContainerProps) {
  const [activeTab, setActiveTab] = useState<TabId>("hero");
  const [isClient, setIsClient] = useState(false);

  // Read from URL hash on mount and listen for hash changes
  useEffect(() => {
    setIsClient(true);
    
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1).toLowerCase();
      if (hash && TAB_CONFIG.some(tab => tab.id === hash)) {
        setActiveTab(hash as TabId);
        onTabChange?.(hash as TabId);
      }
    };

    // Read initial hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [onTabChange]);

  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
    // Update URL hash
    window.location.hash = tabId;
  };

  if (!isClient) {
    return null; // Prevent hydration mismatch
  }

  const activeTabConfig = TAB_CONFIG.find(tab => tab.id === activeTab);
  const ActiveComponent = activeTabConfig?.component;

  return (
    <div className="w-full flex flex-col h-full">
      {/* Tab Navigation - Hidden, only used for content switching via navbar */}
      {/* Tab Content - Minimal scroll per section */}
      <div className="flex-1 overflow-hidden">
        <div className="w-full h-[calc(100vh-4rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-zinc-900 tab-content">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </div>
  );
}
