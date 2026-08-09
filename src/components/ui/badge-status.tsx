/**
 * Badge/Status Component — Visual indicators for status, category, tags
 */
"use client";

import React from "react";
import { cn } from "@/src/utils";
import { X } from "lucide-react";

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "success" | "warning" | "error" | "info" | "secondary";
  size?: "sm" | "md" | "lg";
  removable?: boolean;
  onRemove?: () => void;
}

const variantStyles = {
  primary:
    "bg-blue-500/20 text-blue-200 border border-blue-500/40 hover:bg-blue-500/30",
  success:
    "bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 hover:bg-emerald-500/30",
  warning:
    "bg-yellow-500/20 text-yellow-200 border border-yellow-500/40 hover:bg-yellow-500/30",
  error: "bg-red-500/20 text-red-200 border border-red-500/40 hover:bg-red-500/30",
  info: "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 hover:bg-cyan-500/30",
  secondary:
    "bg-slate-700/50 text-slate-200 border border-slate-600/50 hover:bg-slate-700/70",
};

const sizeStyles = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
  lg: "px-4 py-2 text-base",
};

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  function Badge(
    { variant = "primary", size = "md", removable = false, onRemove, className, children, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-2 rounded-full transition-all duration-200",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
        {removable && (
          <button
            onClick={onRemove}
            className="ml-1 text-current opacity-70 hover:opacity-100 transition-opacity"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    );
  }
);
Badge.displayName = "Badge";
