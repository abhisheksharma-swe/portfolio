/**
 * Footer — Minimal dark, "Portfolio />" logo + copyright
 */

"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/src/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-4 md:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-lg text-blue-500 hover:text-blue-400 transition-colors"
        >
          Portfolio /&gt;
        </Link>

        {/* Copyright */}
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>

        {/* Social */}
        <div className="flex items-center gap-3">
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
                className="p-2 text-zinc-500 hover:text-zinc-200 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
