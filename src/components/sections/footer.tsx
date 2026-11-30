/**
 * Footer — Minimal dark, "Portfolio />" logo + copyright
 */

"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/src/constants";
import { openMail } from "@/src/utils/open-mail";
import { PROFILE } from "@/src/constants/profile";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
  <footer className="border-t border-zinc-800 py-3">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
      {/* Logo */}
      <Link href="/" className="text-sm font-medium text-zinc-200"/>

      {/* Copyright */}
      <p className="text-xs text-zinc-500">
        © {new Date().getFullYear()} {SITE_CONFIG.name}
      </p>

      {/* Social */}
      <div className="flex items-center gap-1">
        {[
          { icon: Github, href: PROFILE.links.github, label: "GitHub" },
          { icon: Linkedin, href: PROFILE.links.linkedin, label: "LinkedIn" },
          { icon: Mail, href: `mailto:${SITE_CONFIG.email}`, label: "Email" },
        ].map((s) => {
          const Icon = s.icon;

          return (
            <a
              key={s.label}
              href={s.href}
              onClick={openMail}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="p-1.5 text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>
    </div>
</footer>
  );
}
