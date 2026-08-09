/**
 * Experience Section — Tab-switched
 * Tabs: Internships | Communities | Interview Experience
 */

"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Briefcase, Users, Mic } from "lucide-react";
import { TabSwitcher } from "@/src/components/ui/tab-switcher";
import { EmptyState } from "@/src/components/ui/empty-state";

type ExpType = "internship" | "community" | "interview";

interface Experience {
  id: string;
  type: ExpType;
  role: string;
  company: string;
  location: string;
  period: { start: string; end: string };
  description: string;
  achievements: string[];
}

const TABS = [
  { id: "internship", label: "Internships",   icon: <Briefcase className="w-3.5 h-3.5" /> },
  { id: "community",  label: "Communities",   icon: <Users className="w-3.5 h-3.5" /> },
  { id: "interview",  label: "Interview Exp", icon: <Mic className="w-3.5 h-3.5" /> },
];

const fadeTab = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.15 } },
};

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<ExpType>("internship");
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await fetch("/api/experience");
        const json = await response.json();
        if (response.ok && json?.success && Array.isArray(json.data)) {
          setExperiences(json.data);
        } else {
          console.error("Failed to load experiences payload:", json);
          setExperiences([]);
        }
      } catch (error) {
        console.error("Failed to fetch experiences:", error);
        setExperiences([]);
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  const grouped = useMemo(() => {
    const map: Record<ExpType, Experience[]> = { internship: [], community: [], interview: [] };
    for (const e of experiences) {
      map[e.type].push(e);
    }
    return map;
  }, [experiences]);

  const tabsWithCounts = TABS.map((t) => ({
    ...t,
    count: grouped[t.id as ExpType].length,
  }));

  const currentExperiences = grouped[activeTab];

  if (loading) {
    return (
      <section id="experience" className="py-16 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="text-zinc-100">My </span>
              <span className="text-blue-500">Experience</span>
            </h2>
          </div>
          <div className="text-center text-slate-400">Loading experiences...</div>
        </div>
      </section>
    );
  }

  const hasAnyExperience = experiences.length > 0;

  return (
    <section id="experience" className="py-16 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-100">My </span>
            <span className="text-blue-500">Experience</span>
          </h2>
        </div>

        {!hasAnyExperience ? (
          <EmptyState subtitle="Experience will be displayed here once added by the admin." />
        ) : (
          <>
            {/* Tab bar */}
            <div className="flex justify-center mb-8">
              <TabSwitcher
                tabs={tabsWithCounts}
                activeTab={activeTab}
                onChange={(id) => setActiveTab(id as ExpType)}
              />
            </div>

            {/* Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={fadeTab}
                initial="initial"
                animate="animate"
                exit="exit"
                role="tabpanel"
                id={`tabpanel-${activeTab}`}
                aria-labelledby={`tab-${activeTab}`}
              >
                {currentExperiences.length === 0 ? (
                  <EmptyState
                    title="Nothing here yet"
                    subtitle="This category will be filled soon."
                  />
                ) : (
                  <div className="relative space-y-4">
                    {/* Vertical timeline line */}
                    <div className="absolute left-5 top-0 bottom-0 w-px bg-zinc-800" />

                    {currentExperiences.map((exp, idx) => (
                      <motion.div
                        key={exp.id}
                        className="relative pl-12"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08, duration: 0.25 }}
                      >
                        {/* Timeline dot */}
                        <div className="absolute left-3 top-5 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center border-2 border-[#09090b]">
                          <div className="w-2 h-2 rounded-full bg-blue-200" />
                        </div>

                        {/* Card */}
                        <div className="glass-card rounded-xl p-5 space-y-3">
                          {/* Header */}
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-semibold text-zinc-100">{exp.company}</h3>
                              <p className="text-blue-400 text-sm font-medium mt-0.5">{exp.role}</p>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <span className="flex items-center gap-1 text-[11px] text-zinc-500 border border-zinc-700 rounded-full px-2 py-0.5">
                                <Calendar className="w-3 h-3" />
                                {exp.period.start} – {exp.period.end}
                              </span>
                              {exp.location && (
                                <span className="flex items-center gap-1 text-[10px] text-zinc-600">
                                  <MapPin className="w-2.5 h-2.5" />
                                  {exp.location}
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-zinc-400 leading-relaxed">{exp.description}</p>

                          {/* Achievements */}
                          {exp.achievements.length > 0 && (
                            <ul className="space-y-1">
                              {exp.achievements.map((a) => (
                                <li key={a} className="flex gap-2 text-xs text-zinc-300">
                                  <span className="text-blue-500 mt-0.5 shrink-0">•</span>
                                  {a}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}
