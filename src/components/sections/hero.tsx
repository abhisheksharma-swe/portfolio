/**
 * Hero Section — Reference: yash-chavan.vercel.app
 * Two-column: text left, photo right. Blue name, CTA buttons, stats bar.
 */

"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, Code2, Layers, Star } from "lucide-react";
import { SITE_CONFIG } from "@/src/constants";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const STATS = [
  { icon: Code2, value: "50+", label: "Projects Shipped" },
  { icon: Layers, value: "5+", label: "Years Experience" },
  { icon: Star, value: "10K+", label: "Happy Users" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-14">
      <div className="max-w-7xl mx-auto px-4 md:px-6 w-full py-16 md:py-20">
        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Available badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-400 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Available for Opportunities
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-zinc-400 text-lg font-medium">Hi, I&apos;m</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                <span className="text-blue-500">{SITE_CONFIG.name}</span>
              </h1>
              <p className="text-xl md:text-2xl text-zinc-300 font-medium">
                {SITE_CONFIG.title}
              </p>
              <p className="text-zinc-400 text-base leading-relaxed max-w-lg pt-2">
                {SITE_CONFIG.description}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm transition-colors"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 font-semibold text-sm transition-colors"
              >
                Get In Touch
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Mail, href: `mailto:${SITE_CONFIG.email}`, label: "Email" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-2 rounded-lg border border-zinc-800 hover:border-blue-500/50 text-zinc-400 hover:text-blue-400 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right: Profile Photo */}
          <motion.div
            className="relative flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-blue-500/10 blur-2xl scale-110" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt={`${SITE_CONFIG.name} - ${SITE_CONFIG.title}`}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-4 border-t border-white/5 pt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {STATS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="flex flex-col items-center gap-1 text-center">
                <Icon className="w-5 h-5 text-blue-500 mb-1" />
                <span className="text-2xl font-bold text-zinc-100">{s.value}</span>
                <span className="text-xs text-zinc-500 uppercase tracking-wider">{s.label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
