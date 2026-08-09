/**
 * Skills Section — All categories displayed vertically
 */

"use client";

import React, { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EmptyState } from "@/src/components/ui/empty-state";

const SKILL_TABS = [
  { id: "Mobile", label: "Android" },
  { id: "Backend", label: "Backend" },
  { id: "AI/ML", label: "AI / ML" },
  { id: "DevOps", label: "DevOps" },
] as const;

type SkillTab = (typeof SKILL_TABS)[number]["id"];

interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  years: number;
}

const ICON_URLS: Record<string, string> = {
  "Kotlin":           "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  "Jetpack Compose":  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
  "MVVM Architecture":"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
  "Room Database":    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
  "Retrofit":         "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  "Coroutines":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  "React":            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "TypeScript":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "Tailwind CSS":     "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  "Next.js":          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "Node.js":          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "PostgreSQL":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "Express.js":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  "Redis":            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  "Prisma":           "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "Spring Boot":      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  "MongoDB":          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "MySQL":            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "TensorFlow Lite":  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  "ML Kit":           "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  "Python":           "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "LangChain":        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "Docker":           "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  "Kubernetes":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
  "Git":              "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  "Firebase":         "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  "GitHub Actions":   "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
};

export function SkillsSection() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch("/api/skills");
        const json = await response.json();
        if (response.ok && json?.success && Array.isArray(json.data)) {
          setSkills(json.data);
        } else {
          console.error("Failed to load skills payload:", json);
          setSkills([]);
        }
      } catch (error) {
        console.error("Failed to fetch skills:", error);
        setSkills([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const grouped = useMemo(() => {
    const map: Record<string, Skill[]> = {};
    for (const t of SKILL_TABS) map[t.id] = [];
    for (const s of skills) {
      if (map[s.category]) map[s.category].push(s);
    }
    return map;
  }, [skills]);

  if (loading) {
    return (
      <section id="skills" className="py-20 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="text-slate-100">Technical </span>
              <span className="text-blue-500">Toolkit</span>
            </h2>
          </div>
          <div className="text-center text-slate-400">Loading skills...</div>
        </div>
      </section>
    );
  }

  const hasAnySkills = skills.length > 0;

  return (
    <section id="skills" className="py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-slate-100">Technical </span>
            <span className="text-blue-500">Toolkit</span>
          </h2>
        </div>

        {!hasAnySkills ? (
          <EmptyState subtitle="Skills will be displayed here once added by the admin." />
        ) : (
          /* All categories vertically */
          <div className="space-y-20">
            {SKILL_TABS.map((tab) => {
              const tabSkills = grouped[tab.id] ?? [];
              return (
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  {/* Category heading */}
                  <div className="text-center mb-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-blue-400">
                      {tab.label}
                    </h3>
                  </div>

                  {/* Skills grid */}
                  {tabSkills.length === 0 ? (
                    <div className="text-center text-slate-400">No {tab.label} skills added yet</div>
                  ) : (
                    <div className="flex flex-wrap justify-center gap-6">
                      {tabSkills.map((skill, idx) => (
                        <motion.div
                          key={skill.id}
                          className="flex flex-col items-center gap-3"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.05, duration: 0.3 }}
                          viewport={{ once: true }}
                        >
                          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent p-3 flex items-center justify-center border border-blue-400/30 shadow-lg">
                            <img
                              src={ICON_URLS[skill.name] || "https://via.placeholder.com/64"}
                              alt={skill.name}
                              className="w-10 h-10"
                            />
                          </div>
                          <div className="text-center">
                            <p className="font-semibold text-sm text-slate-100">{skill.name}</p>
                            <div className="mt-1 flex flex-col items-center gap-1">
                              <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                                  style={{ width: `${skill.proficiency}%` }}
                                />
                              </div>
                              <p className="text-xs text-slate-400">{skill.years}y</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
