/**
 * Education Section — Reference: yash-chavan.vercel.app/education
 * "My Education" split heading, timeline with graduation cap icons, dark cards
 */

"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const EDUCATION = [
  {
    id: "1",
    degree: "Bachelor of Technology — Computer Science",
    institution: "Your University Name",
    period: { start: "2020", end: "2024" },
    score: "CGPA: 8.5/10",
    status: null,
  },
  {
    id: "2",
    degree: "HSC (12th Grade)",
    institution: "Your Junior College",
    period: { start: "2018", end: "2020" },
    score: "Percentage: 85%",
    status: "2020",
  },
  {
    id: "3",
    degree: "SSC (10th Grade)",
    institution: "Your High School",
    period: { start: "2017", end: "2018" },
    score: "Percentage: 90%",
    status: "2018",
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-100">My </span>
            <span className="text-blue-500">Education</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm">Academic background and qualifications.</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-5">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-zinc-800" />

          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              className="relative pl-14"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              {/* Icon dot */}
              <div className="absolute left-2.5 top-4 w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center border-2 border-[#09090b]">
                <GraduationCap className="w-3.5 h-3.5 text-white" />
              </div>

              {/* Card */}
              <div className="glass-card rounded-xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <h3 className="font-semibold text-zinc-100">{edu.degree}</h3>
                    <p className="text-blue-400 text-sm font-medium">{edu.institution}</p>
                    <div className="flex items-center gap-1.5 text-zinc-500 text-xs mt-1">
                      <Calendar className="w-3 h-3" />
                      {edu.period.start} – {edu.period.end}
                      <span className="mx-1">•</span>
                      <span className="font-medium text-zinc-400">{edu.score}</span>
                    </div>
                  </div>
                  {edu.status && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/15 text-blue-300 border border-blue-500/20 shrink-0">
                      {edu.status}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
