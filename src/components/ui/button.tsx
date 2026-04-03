/**
 * Button Component
 * Multiple variants with clean type handling
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gradient" | "glass";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const sizeStyles = {
      sm: "px-3 py-1.5 text-sm h-8",
      md: "px-4 py-2 text-base h-10",
      lg: "px-6 py-3 text-lg h-12",
      icon: "w-10 h-10 p-0",
    };

    const variantStyles = {
      primary:
        "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-400 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50",
      secondary:
        "bg-slate-700 text-slate-100 hover:bg-slate-600 shadow-md hover:shadow-lg",
      outline:
        "border-2 border-blue-600 text-blue-400 hover:bg-blue-600/10 hover:border-blue-500",
      ghost: "text-slate-300 hover:text-white hover:bg-slate-700/30",
      gradient:
        "bg-gradient-to-r from-blue-600 via-slate-600 to-slate-700 text-white hover:shadow-xl shadow-lg shadow-blue-600/20",
      glass:
        "bg-slate-700/40 backdrop-blur-md border border-slate-600/50 text-white hover:bg-slate-600/50 hover:border-slate-500",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        disabled={disabled || isLoading}
        type="button"
        {...props}
      >
        {isLoading && (
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
