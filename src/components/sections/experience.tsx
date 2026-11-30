/**
 * Experience Section — work first, then communities
 */

import React from "react";
import { Calendar } from "lucide-react";
import { PageHeading } from "@/src/components/ui/page-heading";
import { EXPERIENCES } from "@/src/constants/profile";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        <PageHeading lead="My" accent="Experience" />
        <div className="space-y-4">
          {EXPERIENCES.map((exp) => (
            <article key={exp.company} className="glass-card rounded-xl p-5 space-y-3">
              <header className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-zinc-100">{exp.role}</h3>
                  <p className="text-droid-400 text-sm font-medium mt-0.5">{exp.company}</p>
                </div>
                <span className="flex items-center gap-1 text-xs text-zinc-500 border border-zinc-700 rounded-full px-2.5 py-0.5">
                  <Calendar className="w-3 h-3" />
                  {exp.period}
                </span>
              </header>
              <p className="text-sm text-zinc-400 leading-relaxed">{exp.description}</p>
              {exp.achievements.length > 0 && (
                <ul className="space-y-1.5">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex gap-2 text-sm text-zinc-300">
                      <span className="text-droid-500 shrink-0">•</span>
                      {a}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
