/**
 * Projects Section — Tab-switched grid
 * Tabs: Featured | MVP | Experimental
 */

"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Zap, FlaskConical, Star } from "lucide-react";
import { TabSwitcher } from "@/src/components/ui/tab-switcher";
import { EmptyState } from "@/src/components/ui/empty-state";

type ProjectCategory = "featured" | "mvp" | "experimental";

interface Project {
  id: string;
  category: ProjectCategory;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  featured: boolean;
  year: number;
  impact?: string;
}

const TABS = [
  { id: "featured",     label: "Featured",     icon: <Star className="w-3.5 h-3.5" /> },
  { id: "mvp",          label: "MVP",           icon: <Zap className="w-3.5 h-3.5" /> },
  { id: "experimental", label: "Experimental",  icon: <FlaskConical className="w-3.5 h-3.5" /> },
];

const TAG_COLORS: Record<string, string> = {
  "Kotlin":          "bg-purple-500/15 text-purple-300 border-purple-500/20",
  "Jetpack Compose": "bg-green-500/15 text-green-300 border-green-500/20",
  "React":           "bg-cyan-500/15 text-cyan-300 border-cyan-500/20",
  "Node.js":         "bg-green-600/15 text-green-300 border-green-600/20",
  "TensorFlow Lite": "bg-orange-500/15 text-orange-300 border-orange-500/20",
  "WebSocket":       "bg-blue-500/15 text-blue-300 border-blue-500/20",
  "Firebase":        "bg-yellow-500/15 text-yellow-300 border-yellow-500/20",
  "Room":            "bg-blue-600/15 text-blue-300 border-blue-600/20",
  "TypeScript":      "bg-blue-400/15 text-blue-300 border-blue-400/20",
  "Next.js":         "bg-zinc-500/15 text-zinc-300 border-zinc-500/20",
  "TailwindCSS":     "bg-cyan-600/15 text-cyan-300 border-cyan-600/20",
  "AWS":             "bg-orange-400/15 text-orange-300 border-orange-400/20",
  "Python":          "bg-yellow-600/15 text-yellow-300 border-yellow-600/20",
  "PostgreSQL":      "bg-blue-700/15 text-blue-300 border-blue-700/20",
  "ML Kit":          "bg-red-500/15 text-red-300 border-red-500/20",
  "Android":         "bg-green-500/15 text-green-300 border-green-500/20",
  "LangChain":       "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
  "FastAPI":         "bg-teal-500/15 text-teal-300 border-teal-500/20",
};

const GRADIENTS = [
  "from-blue-600/20 via-indigo-600/10 to-purple-600/20",
  "from-green-600/20 via-teal-600/10 to-cyan-600/20",
  "from-purple-600/20 via-pink-600/10 to-rose-600/20",
  "from-orange-600/20 via-amber-600/10 to-yellow-600/20",
  "from-cyan-600/20 via-sky-600/10 to-blue-600/20",
];

function tagClass(tag: string) {
  return TAG_COLORS[tag] ?? "bg-zinc-700/30 text-zinc-300 border-zinc-600/30";
}

const fadeTab = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.15 } },
};

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("featured");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch("/api/projects");
        const json = await response.json();
        if (response.ok && json?.success && Array.isArray(json.data)) {
          setProjects(json.data);
        } else {
          console.error("Failed to load projects payload:", json);
          setProjects([]);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const grouped = useMemo(() => {
    const map: Record<ProjectCategory, Project[]> = { featured: [], mvp: [], experimental: [] };
    for (const p of projects) {
      map[p.category].push(p);
    }
    return map;
  }, [projects]);

  const tabsWithCounts = TABS.map((t) => ({
    ...t,
    count: grouped[t.id as ProjectCategory].length,
  }));

  const currentProjects = grouped[activeTab];

  if (loading) {
    return (
      <section id="projects" className="py-16 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="text-zinc-100">My </span>
              <span className="text-blue-500">Projects</span>
            </h2>
          </div>
          <div className="text-center text-slate-400">Loading projects...</div>
        </div>
      </section>
    );
  }

  const hasAnyProjects = projects.length > 0;

  return (
    <section id="projects" className="py-16 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-100">My </span>
            <span className="text-blue-500">Projects</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-sm max-w-lg mx-auto">
            Production-grade builds, real-world MVPs, and experimental research.
          </p>
        </div>

        {!hasAnyProjects ? (
          <EmptyState subtitle="Projects will be displayed here once added by the admin." />
        ) : (
          <>
            {/* Tab bar */}
            <div className="flex justify-center mb-8">
              <TabSwitcher
                tabs={tabsWithCounts}
                activeTab={activeTab}
                onChange={(id) => setActiveTab(id as ProjectCategory)}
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
                {currentProjects.length === 0 ? (
                  <EmptyState
                    title="No projects here yet"
                    subtitle="This category is currently being built. Check back soon."
                  />
                ) : (
                  <div className="grid sm:grid-cols-2 gap-5">
                    {currentProjects.map((project, idx) => (
                      <motion.div
                        key={project.id}
                        className="glass-card rounded-xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform duration-300"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.07, duration: 0.25 }}
                      >
                        {/* Image area */}
                        <div className={`h-36 bg-gradient-to-br ${GRADIENTS[idx % GRADIENTS.length]} flex items-center justify-center border-b border-white/5`}>
                          <span className="text-5xl font-black text-white/10 select-none">
                            {project.title.charAt(0)}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex flex-col flex-1 p-4 space-y-3">
                          <div>
                            <h3 className="text-base font-semibold text-zinc-100">{project.title}</h3>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{project.description}</p>
                          </div>

                          {project.impact && (
                            <div className="text-xs text-blue-400 font-medium">✦ {project.impact}</div>
                          )}

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span key={tag} className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${tagClass(tag)}`}>
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Actions */}
                          <div className="flex gap-2 mt-auto pt-1">
                            {project.link && project.link !== "#" && (
                              <a href={project.link} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-700 hover:border-blue-500/50 text-zinc-300 hover:text-blue-400 text-xs font-medium transition-colors">
                                <ExternalLink className="w-3 h-3" /> Live
                              </a>
                            )}
                            {project.github && (
                              <a href={project.github} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-zinc-100 text-xs font-medium transition-colors">
                                <Github className="w-3 h-3" /> GitHub
                              </a>
                            )}
                            <span className="ml-auto text-[10px] text-zinc-600 self-center">{project.year}</span>
                          </div>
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
