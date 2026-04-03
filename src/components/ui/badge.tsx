/**
 * Badge Component
 * Tag and label variants
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "success" | "warning" | "error";
  size?: "sm" | "md";
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", size = "md", children, ...props }, ref) => {
    const variantStyles = {
      default: "bg-indigo-100 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-200",
      secondary: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-200",
      outline: "border border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400",
      success: "bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-200",
      warning: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-200",
      error: "bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-200",
    };

    const sizeStyles = {
      sm: "px-2 py-1 text-xs font-medium rounded",
      md: "px-3 py-1.5 text-sm font-medium rounded-md",
    };

    return (
      <div
        ref={ref}
        className={cn("inline-flex items-center font-medium", variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
