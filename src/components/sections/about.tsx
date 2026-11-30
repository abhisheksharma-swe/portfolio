/**
 * About Section — summary and what I can build
 */

import React from "react";
import { PageHeading } from "@/src/components/ui/page-heading";
import { PROFILE, CAPABILITIES } from "@/src/constants/profile";

export function AboutSection() {
  return (
    <section id="about" className="py-16 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <PageHeading lead="What I Can" accent="Build" note={PROFILE.summary} />
        <div className="grid md:grid-cols-3 gap-4">
          {CAPABILITIES.map((c) => (
            <div key={c.title} className="glass-card rounded-xl p-5 flex flex-col gap-3">
              <h3 className="font-semibold text-zinc-100">{c.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{c.desc}</p>
              <p className="mt-auto pt-3 border-t border-white/5 text-xs text-droid-300">Seen in: {c.proof}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
