/**
 * Navbar — Full navigation with all sections
 */

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { cn } from "@/src/utils";
import { SITE_CONFIG } from "@/src/constants";
import { openMail } from "@/src/utils/open-mail";
import { PROFILE } from "@/src/constants/profile";

const NAV_LINKS = [
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { icon: Github, href: PROFILE.links.github, label: "GitHub" },
  { icon: Linkedin, href: PROFILE.links.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${SITE_CONFIG.email}`, label: "Email" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleHashChange = () => {
      setActiveHash(window.location.hash.slice(1).toLowerCase());
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", handleHashChange);

    handleHashChange();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navDisabled = pathname.startsWith("/auth") || pathname.startsWith("/admin");

  const isActive = (href: string) => {
    if (href.startsWith("#")) {
      return activeHash === href.slice(1);
    }
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.includes(href)) return true;
    return false;
  };

  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-slate-950/95 backdrop-blur-lg border-b border-slate-800 shadow-lg"
          : "bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo with gradient */}
        <Link
          href="/"
          className="font-bold text-2xl bg-gradient-to-r from-droid-400 to-droid-500 bg-clip-text text-transparent hover:from-droid-300 hover:to-droid-400 transition-all duration-300 shrink-0 flex items-center gap-2"
          aria-label="Portfolio home"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-droid-600 to-droid-500 rounded-lg flex items-center justify-center text-slate-950 font-bold text-sm">
            A
          </div>
          <span className="hidden sm:inline">Abhishek</span>
        </Link>

        {/* Desktop Nav — centered without scroll */}
        <nav className="hidden md:flex items-center gap-2 flex-1 justify-center overflow-hidden px-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all duration-300 whitespace-nowrap flex-shrink-0",
                isActive(link.href)
                  ? "text-slate-950 bg-gradient-to-r from-droid-600 to-droid-500 shadow-lg shadow-droid-500/20"
                  : navDisabled
                    ? "text-slate-500 cursor-not-allowed"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/30"
              )}
              onClick={(e) => {
                if (navDisabled) {
                  e.preventDefault();
                  return;
                }
                e.preventDefault();
                window.location.hash = link.href;
              }}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop: Social icons + Resume */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {SOCIAL_LINKS.map((s) => {
            const Icon = s.icon;
            return (
              <motion.a
                key={s.label}
                href={s.href}
                onClick={openMail}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2.5 text-slate-400 hover:text-droid-300 transition-colors bg-slate-700/30 hover:bg-droid-600/30 rounded-lg"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            );
          })}
          {PROFILE.links.resume && (
          <motion.a
            href={PROFILE.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: navDisabled ? 1 : 1.05 }}
            whileTap={{ scale: navDisabled ? 1 : 0.95 }}
            className={cn(
              "ml-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 shadow-lg shadow-droid-600/30",
              navDisabled
                ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                : "bg-gradient-to-r from-droid-600 to-droid-500 hover:from-droid-500 hover:to-droid-400 text-slate-950 hover:shadow-droid-600/50"
            )}
          >
            Resume
          </motion.a>
          )}
        </div>

        {/* Mobile toggle */}
        <motion.button
          className="md:hidden p-2 text-slate-400 hover:text-droid-400 transition-colors bg-slate-700/30 hover:bg-slate-600/40 rounded-lg"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden bg-slate-900/95 backdrop-blur-lg border-b border-slate-800"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="block px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-300 hover:text-white hover:bg-droid-600/30 transition-all bg-slate-700/20"
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.hash = link.href;
                      setIsOpen(false);
                    }}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4 flex items-center gap-3 border-t border-slate-700 mt-4">
                {SOCIAL_LINKS.map((s) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      onClick={openMail}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      whileHover={{ scale: 1.1 }}
                      className="p-2.5 text-slate-400 hover:text-droid-300 transition-colors bg-slate-700/30 hover:bg-droid-600/30 rounded-lg"
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  );
                })}
                {PROFILE.links.resume && (
                <motion.a
                  href={PROFILE.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="ml-auto px-4 py-2 rounded-lg bg-gradient-to-r from-droid-600 to-droid-500 hover:from-droid-500 hover:to-droid-400 text-slate-950 text-sm font-semibold transition-all shadow-lg shadow-droid-600/30"
                >
                  Resume
                </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
