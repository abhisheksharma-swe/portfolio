/**
 * Section Title Component
 * Consistent section headings
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  variant?: "default" | "large";
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  description,
  centered = true,
  variant = "default",
}) => {
  return (
    <div className={cn("space-y-4", centered && "text-center")}>
      {subtitle && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900">
          <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{subtitle}</span>
        </div>
      )}
      <h2
        className={cn(
          "font-bold tracking-tight",
          variant === "large"
            ? "text-5xl md:text-6xl"
            : "text-3xl md:text-4xl"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export { SectionTitle };
