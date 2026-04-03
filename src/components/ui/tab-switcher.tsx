/**
 * TabSwitcher — Reusable animated pill-tab component
 * Used by Skills, Projects, Experience, Achievements, More sections
 */

"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/src/utils";

export interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
}

interface TabSwitcherProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  size?: "sm" | "md";
}

export function TabSwitcher({
  tabs,
  activeTab,
  onChange,
  className,
  size = "md",
}: TabSwitcherProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 bg-zinc-900/80 border border-white/8 rounded-full p-1 w-fit",
        className
      )}
      role="tablist"
      aria-label="Section tabs"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full font-medium transition-colors duration-200 select-none",
              size === "sm"
                ? "px-3 py-1 text-xs"
                : "px-4 py-1.5 text-sm",
              isActive
                ? "text-white"
                : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            {/* Animated background pill */}
            {isActive && (
              <motion.span
                className="absolute inset-0 rounded-full bg-blue-500"
                layoutId="tab-pill"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
              />
            )}
            {/* Content */}
            <span className="relative z-10 flex items-center gap-1.5">
              {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "text-xs px-1.5 py-0.5 rounded-full",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-zinc-800 text-zinc-500"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
