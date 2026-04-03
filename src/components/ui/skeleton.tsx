/**
 * Skeleton Component
 * Loading placeholder with shimmer effect
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  circle?: boolean;
  width?: string;
  height?: string;
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, count = 1, circle = false, width = "100%", height = "12px", ...props }, ref) => {
    return (
      <>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            ref={i === 0 ? ref : undefined}
            className={cn(
              "bg-gradient-to-r from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-700 animate-pulse",
              circle ? "rounded-full" : "rounded-lg",
              className
            )}
            style={{
              width: circle ? height : width,
              height,
            }}
            {...props}
          />
        ))}
      </>
    );
  }
);

Skeleton.displayName = "Skeleton";

export { Skeleton };
