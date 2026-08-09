/**
 * Reusable Timeline Component — Eliminates code duplication for experience/education
 */
"use client";

import React from "react";
import { cn } from "@/src/utils";
import { Badge } from "./badge-status";

export interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description?: string;
  achievements?: string[];
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  badge?: string;
  badgeVariant?: "primary" | "success" | "warning" | "error" | "info" | "secondary";
}

interface TimelineProps {
  items: TimelineItem[];
  variant?: "vertical" | "centered";
  accentColor?: "blue" | "emerald" | "purple" | "amber";
}

const accentColors = {
  blue: {
    dot: "bg-blue-500",
    line: "bg-gradient-to-b from-blue-500 to-slate-700",
    accent: "text-blue-400",
  },
  emerald: {
    dot: "bg-emerald-500",
    line: "bg-gradient-to-b from-emerald-500 to-slate-700",
    accent: "text-emerald-400",
  },
  purple: {
    dot: "bg-purple-500",
    line: "bg-gradient-to-b from-purple-500 to-slate-700",
    accent: "text-purple-400",
  },
  amber: {
    dot: "bg-amber-500",
    line: "bg-gradient-to-b from-amber-500 to-slate-700",
    accent: "text-amber-400",
  },
};

/**
 * Reusable Timeline Component
 */
export function Timeline({
  items,
  variant = "vertical",
  accentColor = "blue",
}: TimelineProps) {
  const colors = accentColors[accentColor];

  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className={cn(
          "absolute left-6 top-0 bottom-0 w-0.5 hidden md:block",
          colors.line
        )}
      />

      <div className="space-y-8">
        {items.map((item, index) => (
          <TimelineItemComponent
            key={item.id}
            item={item}
            index={index}
            colors={colors}
            showLine={index < items.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Individual Timeline Item Component
 */
function TimelineItemComponent({
  item,
  index,
  colors,
  showLine,
}: {
  item: TimelineItem;
  index: number;
  colors: typeof accentColors.blue;
  showLine: boolean;
}) {
  const Icon = item.icon;

  return (
    <div className="relative pl-16 md:pl-20">
      {/* Dot indicator */}
      <div
        className={cn(
          "absolute left-0 md:left-2 top-2 h-3 w-3 rounded-full border-2 border-slate-950",
          colors.dot
        )}
      />

      {/* Content card */}
      <div className="rounded-lg border border-slate-800 bg-gradient-to-br from-slate-900/50 to-slate-800/30 p-5 hover:border-slate-700 transition-all duration-300">
        {/* Header with icon, title, and badge */}
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex items-start gap-3 flex-1">
            {Icon && (
              <Icon className={cn("h-5 w-5 mt-1 flex-shrink-0", colors.accent)} />
            )}
            <div>
              <h4 className="font-semibold text-white text-lg">{item.title}</h4>
              <p className="text-sm text-slate-400">{item.subtitle}</p>
            </div>
          </div>
          {item.badge && (
            <Badge variant={item.badgeVariant || "secondary"} size="sm">
              {item.badge}
            </Badge>
          )}
        </div>

        {/* Date */}
        <div className={cn("text-xs font-medium mb-3", colors.accent)}>
          {item.date}
        </div>

        {/* Description */}
        {item.description && (
          <p className="text-sm text-slate-300 mb-4 leading-relaxed">
            {item.description}
          </p>
        )}

        {/* Achievements */}
        {item.achievements && item.achievements.length > 0 && (
          <ul className="space-y-2">
            {item.achievements.map((achievement, idx) => (
              <li
                key={idx}
                className="text-sm text-slate-400 flex gap-2 before:content-['→'] before:text-slate-600"
              >
                <span className="flex-1">{achievement}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * Simplified Timeline Variant for simple date + title items
 */
export function SimpleTimeline({
  items,
}: {
  items: Array<{ date: string; title: string; subtitle?: string }>;
}) {
  return (
    <div className="space-y-6">
      {items.map((item, index) => (
        <div key={index} className="flex gap-6">
          <div className="flex flex-col items-center">
            <div className="h-3 w-3 rounded-full bg-blue-500 border-2 border-slate-950" />
            {index < items.length - 1 && (
              <div className="h-12 w-0.5 bg-gradient-to-b from-blue-500 to-slate-700 mt-2" />
            )}
          </div>
          <div className="pt-1">
            <p className="text-xs font-semibold text-blue-400">{item.date}</p>
            <p className="text-lg font-semibold text-white">{item.title}</p>
            {item.subtitle && (
              <p className="text-sm text-slate-400">{item.subtitle}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
