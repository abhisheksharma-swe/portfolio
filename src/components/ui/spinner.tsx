/**
 * Spinner Component
 * Loading indicator
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = "md", className }) => {
  const sizeStyles = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div className={cn(sizeStyles[size], "border-2 border-slate-200 dark:border-slate-700 border-t-indigo-600 rounded-full animate-spin")} />
    </div>
  );
};

export { Spinner };
