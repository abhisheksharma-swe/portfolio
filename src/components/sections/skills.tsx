/**
 * Skills Section — grouped skill tags
 */

import { PageHeading } from "@/src/components/ui/page-heading";
import React from "react";
import { SKILL_GROUPS } from "@/src/constants/profile";

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <PageHeading lead="Technical" accent="Toolkit" />

        <div className="grid md:grid-cols-2 gap-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="glass-card rounded-xl p-5 space-y-3">
              <h3 className="font-semibold text-droid-400">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-xs text-zinc-300">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
