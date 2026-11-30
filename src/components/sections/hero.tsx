/**
 * Hero Section — headline beside the app in phone frames
 */

"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/src/constants";
import { PROFILE, STATS, HERO_SCREENS } from "@/src/constants/profile";
import { openMail } from "@/src/utils/open-mail";

const SOCIALS = [
  { icon: Github, href: PROFILE.links.github, label: "GitHub" },
  { icon: Linkedin, href: PROFILE.links.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${SITE_CONFIG.email}`, label: "Email" },
];

export function HeroSection() {
  return (
    <section id="hero" className="hero-glow relative overflow-hidden pt-24 pb-16 md:pt-28">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
          <div className="rise space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-droid-500/30 bg-droid-500/10 text-droid-300 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-droid-500" />
              {PROFILE.availability}
            </span>

            <p className="font-semibold text-zinc-300">
              {SITE_CONFIG.name} · Android Developer
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-white">
              I build apps <span className="text-droid-500">people actually use.</span>
            </h1>
            <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">{PROFILE.headline}</p>

            <div className="flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-droid-500 hover:bg-droid-300 text-slate-950 font-bold text-sm transition-colors">
                See what I&apos;ve built
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="inline-flex items-center px-6 py-3 rounded-full border border-white/20 hover:border-droid-500 text-zinc-200 font-semibold text-sm transition-colors">
                Get in touch
              </a>
            </div>

            <div className="flex gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  onClick={openMail}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-lg border border-white/10 hover:border-droid-500/60 text-zinc-400 hover:text-droid-300 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="rise flex justify-center items-start pb-8">
            {HERO_SCREENS.map((screen, i) => (
              <div key={screen.src} className={`phone w-[46%] max-w-[230px] ${i === 0 ? "-rotate-6 -mr-4 z-10" : "rotate-6 translate-y-8"}`}>
                <Image src={screen.src} alt={screen.alt} width={720} height={1600} sizes="230px" priority className="block w-full h-auto" />
              </div>
            ))}
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
              <dt className="mt-1 text-xs text-zinc-400 uppercase tracking-wider">{s.label}</dt>
              <dd className="text-3xl font-extrabold text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
