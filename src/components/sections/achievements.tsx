/**
 * Achievements Section — NEW
 * Tabs: Wins | Certificates | Accomplishments
 * Grid cards with icon + title + description
 */

"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, BadgeCheck, Star, Code, Zap } from "lucide-react";
import { ACHIEVEMENTS } from "@/src/constants";
import { TabSwitcher } from "@/src/components/ui/tab-switcher";
import { EmptyState } from "@/src/components/ui/empty-state";

type AchievementType = "win" | "certificate" | "accomplishment";

const TABS = [
  { id: "win",           label: "Wins",            icon: <Trophy className="w-3.5 h-3.5" /> },
  { id: "certificate",   label: "Certificates",    icon: <BadgeCheck className="w-3.5 h-3.5" /> },
  { id: "accomplishment",label: "Accomplishments",  icon: <Star className="w-3.5 h-3.5" /> },
];

function AchievementIcon({ icon }: { icon: string }) {
  const cls = "w-6 h-6";
  const map: Record<string, React.ReactNode> = {
    trophy: <Trophy className={cls} />,
    badge:  <BadgeCheck className={cls} />,
    star:   <Star className={cls} />,
    code:   <Code className={cls} />,
    zap:    <Zap className={cls} />,
  };
  return <>{map[icon] ?? <Star className={cls} />}</>;
}

const ICON_BG: Record<AchievementType, string> = {
  win:           "bg-yellow-500/15 text-yellow-400",
  certificate:   "bg-blue-500/15 text-blue-400",
  accomplishment:"bg-emerald-500/15 text-emerald-400",
};

const fadeTab = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.15 } },
};

export function AchievementsSection() {
  const [activeTab, setActiveTab] = useState<AchievementType>("win");

  const grouped = useMemo(() => {
    const map: Record<AchievementType, typeof ACHIEVEMENTS[number][]> = {
      win: [], certificate: [], accomplishment: [],
    };
    for (const a of ACHIEVEMENTS) {
      (map[a.type] as typeof ACHIEVEMENTS[number][]).push(a as typeof ACHIEVEMENTS[number]);
    }
    return map;
  }, []);

  const tabsWithCounts = TABS.map((t) => ({
    ...t,
    count: grouped[t.id as AchievementType].length,
  }));

  const items = grouped[activeTab];

  return (
    <section id="achievements" className="py-16 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-100">My </span>
            <span className="text-blue-500">Achievements</span>
          </h2>
        </div>

        {/* Tab bar */}
        <div className="flex justify-center mb-8">
          <TabSwitcher
            tabs={tabsWithCounts}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as AchievementType)}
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
            {items.length === 0 ? (
              <EmptyState
                title="Nothing here yet"
                subtitle="Check back soon for updates."
              />
            ) : (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {items.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    className="glass-card rounded-xl p-5 space-y-3 hover:border-blue-500/20 transition-colors group"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.06, duration: 0.22 }}
                  >
                    {/* Icon */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${ICON_BG[activeTab]}`}>
                      <AchievementIcon icon={item.icon} />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="font-semibold text-zinc-100 text-sm">{item.title}</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{item.description}</p>
                    </div>

                    {/* Year */}
                    <span className="text-[10px] text-zinc-600">{item.year}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
