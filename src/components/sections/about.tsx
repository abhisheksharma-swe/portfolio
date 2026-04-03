/**
 * About Section — Dark theme stats cards, "About Me" split heading
 */

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Users, Briefcase, Trophy } from "lucide-react";

const STATS = [
  { icon: Code2, value: "50+", label: "Projects Completed" },
  { icon: Users, value: "10K+", label: "Happy Users" },
  { icon: Briefcase, value: "5+", label: "Years Experience" },
  { icon: Trophy, value: "15+", label: "Team Members Led" },
];

const VALUES = [
  { title: "Clean Architecture", desc: "Writing code that's maintainable, testable, and scales." },
  { title: "User-Focused Design", desc: "Building solutions that solve real problems with intuitive UX." },
  { title: "Continuous Learning", desc: "Staying updated with latest technologies and best practices." },
  { title: "Attention to Detail", desc: "Delivering pixel-perfect implementations with zero bugs." },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 md:px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Heading */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-100">About </span>
            <span className="text-blue-500">Me</span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            With 5+ years of experience, I specialize in creating production-grade applications that scale. From mobile apps to full-stack systems, I bring technical excellence and clean architecture principles to every project.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="glass-card rounded-xl p-5 flex flex-col items-center text-center gap-2"
              >
                <Icon className="w-5 h-5 text-blue-500" />
                <span className="text-2xl font-bold text-zinc-100">{stat.value}</span>
                <span className="text-xs text-zinc-500">{stat.label}</span>
              </div>
            );
          })}
        </motion.div>

        {/* Core Values */}
        <div>
          <motion.h3
            className="text-xl font-semibold text-zinc-300 mb-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Core Values
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-4">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                className="glass-card rounded-xl p-5 space-y-1.5"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <h4 className="font-semibold text-zinc-200">{v.title}</h4>
                <p className="text-sm text-zinc-400">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
