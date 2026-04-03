/**
 * Input Component
 * Controlled text input with validation
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-foreground">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        className={cn(
          "w-full px-4 py-2.5 rounded-lg border-2 border-slate-200 bg-white text-foreground transition-colors duration-200",
          "focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-400",
          "dark:bg-slate-900 dark:border-slate-700 dark:focus:border-indigo-400",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error && "border-red-500 focus:border-red-500 focus:ring-red-400",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
      {helperText && !error && <p className="text-sm text-muted-foreground mt-1">{helperText}</p>}
    </div>
  )
);

Input.displayName = "Input";

export { Input };
