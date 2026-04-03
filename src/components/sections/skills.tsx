/**
 * Skills Section — All categories displayed vertically
 */

"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { SKILLS } from "@/src/constants";
import { EmptyState } from "@/src/components/ui/empty-state";

const SKILL_TABS = [
  { id: "Mobile", label: "Android" },
  { id: "Backend", label: "Backend" },
  { id: "AI/ML", label: "AI / ML" },
  { id: "DevOps", label: "DevOps" },
] as const;

type SkillTab = (typeof SKILL_TABS)[number]["id"];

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
  const grouped = useMemo(() => {
    const map: Record<string, typeof SKILLS[number][]> = {};
    for (const t of SKILL_TABS) map[t.id] = [];
    for (const s of SKILLS) {
      if (map[s.category]) (map[s.category] as typeof SKILLS[number][]).push(s as typeof SKILLS[number]);
    }
    return map;
  }, []);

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

        {/* All categories vertically */}
        <div className="space-y-20">
          {SKILL_TABS.map((tab) => {
            const skills = grouped[tab.id] ?? [];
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
                {skills.length === 0 ? (
                  <EmptyState subtitle={`No skills listed yet for ${tab.label}.`} />
                ) : (
                  <div className="flex flex-wrap justify-center gap-6">
                    {skills.map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        className="flex flex-col items-center gap-3"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.06, duration: 0.3 }}
                        viewport={{ once: true }}
                        title={skill.name}
                      >
                        <div className="w-20 h-20 flex items-center justify-center rounded-xl bg-gradient-to-br from-slate-700/50 to-slate-800/30 hover:from-slate-600/60 hover:to-slate-700/40 transition-all duration-300 shadow-lg hover:shadow-blue-500/20">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={ICON_URLS[skill.name] ?? "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg"}
                            alt={skill.name}
                            className="w-12 h-12 object-contain filter drop-shadow-lg"
                            loading="lazy"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                          />
                        </div>
                        <span className="text-sm text-slate-300 text-center font-semibold max-w-24">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
