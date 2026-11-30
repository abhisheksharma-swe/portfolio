/**
 * Education Section
 */

import React from "react";
import { GraduationCap } from "lucide-react";
import { PageHeading } from "@/src/components/ui/page-heading";
import { EDUCATION } from "@/src/constants/profile";

export function EducationSection() {
  return (
    <section id="education" className="py-16 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <PageHeading lead="My" accent="Education" />
        <div className="max-w-3xl mx-auto space-y-4">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="glass-card rounded-xl p-5 flex gap-3">
                <GraduationCap className="w-5 h-5 text-droid-400 shrink-0" />
                <div className="flex-1 flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-zinc-100 text-sm">{edu.degree}</h3>
                    {edu.institution && <p className="text-droid-400 text-xs">{edu.institution}</p>}
                  </div>
                  <div className="space-y-1 sm:text-right">
                    <p className="text-zinc-300 text-xs font-medium">{edu.board}</p>
                    {edu.period && <p className="text-zinc-500 text-xs">{edu.period}</p>}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
