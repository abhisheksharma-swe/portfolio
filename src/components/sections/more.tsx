/**
 * More Section — Tools & Resources
 * Tabs: Tools | Resources
 * Inspired by yash-chavan.vercel.app/more
 */

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, BookOpen, ExternalLink } from "lucide-react";
import { TOOLS, RESOURCES } from "@/src/constants";
import { TabSwitcher } from "@/src/components/ui/tab-switcher";
import { EmptyState } from "@/src/components/ui/empty-state";

type MoreTab = "tools" | "resources";

const TABS = [
  { id: "tools",     label: "Tools",     icon: <Wrench className="w-3.5 h-3.5" /> },
  { id: "resources", label: "Resources", icon: <BookOpen className="w-3.5 h-3.5" /> },
];

const TOOL_ICONS: Record<string, string> = {
  vscode:  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  android: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
  git:     "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  docker:  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  figma:   "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  github:  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  firebase:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  vercel:  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  postman: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/postman.svg",
  linear:  "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linear.svg",
};

const RESOURCE_TYPE_COLORS: Record<string, string> = {
  docs:      "bg-blue-500/15 text-blue-400 border-blue-500/20",
  course:    "bg-purple-500/15 text-purple-400 border-purple-500/20",
  community: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
};

const fadeTab = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.15 } },
};

export function MoreSection() {
  const [activeTab, setActiveTab] = useState<MoreTab>("tools");

  return (
    <section id="more" className="py-16 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-100">Explore </span>
            <span className="text-blue-500">More</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-sm">Tools I use daily and resources I recommend.</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <TabSwitcher
            tabs={TABS}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as MoreTab)}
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
            {activeTab === "tools" && (
              TOOLS.length === 0 ? (
                <EmptyState title="No tools listed yet." />
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {TOOLS.map((tool, idx) => (
                    <motion.div
                      key={tool.name}
                      className="skill-tile"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.04, duration: 0.2 }}
                    >
                      <div className="w-10 h-10 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={TOOL_ICONS[tool.icon] ?? ""}
                          alt={tool.name}
                          className="w-7 h-7 object-contain"
                          loading="lazy"
                          onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0"; }}
                        />
                      </div>
                      <span className="text-xs text-zinc-300 text-center font-medium leading-tight">
                        {tool.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )
            )}

            {activeTab === "resources" && (
              RESOURCES.length === 0 ? (
                <EmptyState title="No resources listed yet." />
              ) : (
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {RESOURCES.map((res, idx) => (
                    <motion.a
                      key={res.name}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-card rounded-xl p-4 space-y-2 hover:border-blue-500/20 hover:-translate-y-0.5 transition-all duration-200 group"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.22 }}
                    >
                      <div className="flex items-start justify-between">
                        <h3 className="text-sm font-semibold text-zinc-100">{res.name}</h3>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-blue-400 transition-colors shrink-0" />
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{res.description}</p>
                      <span className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full border ${RESOURCE_TYPE_COLORS[res.type]}`}>
                        {res.type}
                      </span>
                    </motion.a>
                  ))}
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
