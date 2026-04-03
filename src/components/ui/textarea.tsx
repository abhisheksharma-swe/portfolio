/**
 * Textarea Component
 * Multi-line input with character counter
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  showCharCount?: boolean;
  maxCharacters?: number;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, label, error, helperText, showCharCount = false, maxCharacters, ...props },
    ref
  ) => {
    const [charCount, setCharCount] = React.useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCharCount(e.target.value.length);
      props.onChange?.(e);
    };

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium mb-2 text-foreground">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            "w-full px-4 py-2.5 rounded-lg border-2 border-slate-200 bg-white text-foreground transition-colors duration-200 resize-none",
            "focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-400",
            "dark:bg-slate-900 dark:border-slate-700 dark:focus:border-indigo-400",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-red-500 focus:border-red-500 focus:ring-red-400",
            className
          )}
          onChange={handleChange}
          maxLength={maxCharacters}
          {...props}
        />
        <div className="flex justify-between items-start mt-2">
          <div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            {helperText && !error && <p className="text-sm text-muted-foreground">{helperText}</p>}
          </div>
          {showCharCount && maxCharacters && (
            <p className="text-xs text-muted-foreground">
              {charCount} / {maxCharacters}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
