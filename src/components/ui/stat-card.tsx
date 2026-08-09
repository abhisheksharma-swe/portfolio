/**
 * Stat Card Component — Enhanced with gradient and proper hierarchy
 */
"use client";

import React from "react";
import { cn } from "@/src/utils";
import { LucideIcon } from "lucide-react";

export interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  subtitle?: string;
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
}

const variantStyles = {
  primary: "from-blue-600/20 to-blue-500/10 border-blue-500/30 hover:border-blue-500/50",
  secondary: "from-slate-700/20 to-slate-600/10 border-slate-600/30 hover:border-slate-500/50",
  accent: "from-purple-600/20 to-purple-500/10 border-purple-500/30 hover:border-purple-500/50",
};

const sizeStyles = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function StatCard({
  icon: Icon,
  value,
  label,
  subtitle,
  variant = "primary",
  size = "md",
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border backdrop-blur-sm transition-all duration-300",
        "hover:shadow-lg hover:shadow-blue-500/20",
        `bg-gradient-to-br ${variantStyles[variant]}`,
        sizeStyles[size]
      )}
    >
      {/* Background gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

      <div className="relative space-y-3 flex flex-col items-center text-center">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
          <Icon className="w-5 h-5 text-white" />
        </div>

        <div className="space-y-1">
          <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
            {value}
          </div>
          <p className="text-sm font-medium text-slate-400">{label}</p>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
