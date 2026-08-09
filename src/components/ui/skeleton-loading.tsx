/**
 * Skeleton Loading Components — Premium loading states with shimmer
 */
"use client";

import React from "react";
import { cn } from "@/src/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "card" | "avatar" | "button" | "title" | "line";
}

export function Skeleton({
  variant = "text",
  className,
  ...props
}: SkeletonProps) {
  const baseClasses =
    "animate-shimmer bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 bg-[length:200%_100%]";

  const variants = {
    text: "h-4 rounded",
    card: "h-64 rounded-lg",
    avatar: "h-12 w-12 rounded-full",
    button: "h-10 rounded-lg w-20",
    title: "h-8 rounded w-3/4",
    line: "h-3 rounded-full w-full",
  };

  return (
    <div
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    />
  );
}

/**
 * Skeleton for card content
 */
export function CardSkeleton() {
  return (
    <div className="space-y-4 p-6">
      <Skeleton variant="title" />
      <Skeleton variant="line" />
      <Skeleton variant="line" className="w-5/6" />
      <div className="grid grid-cols-2 gap-4 pt-2">
        <Skeleton variant="button" />
        <Skeleton variant="button" />
      </div>
    </div>
  );
}

/**
 * Skeleton for stat grid
 */
export function StatGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-3 p-6 rounded-xl border border-slate-800">
          <Skeleton variant="avatar" className="mx-auto" />
          <Skeleton variant="title" className="mx-auto w-4/5" />
          <Skeleton variant="line" className="w-3/4 mx-auto" />
        </div>
      ))}
    </div>
  );
}

/**
 * Skeleton for list items
 */
export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-3 p-4 border-b border-slate-800">
          <Skeleton variant="title" />
          <Skeleton variant="line" className="w-5/6" />
          <Skeleton variant="line" className="w-4/5" />
        </div>
      ))}
    </div>
  );
}

/**
 * Skeleton for table
 */
export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="space-y-2 border border-slate-800 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="grid gap-4 p-4 border-b border-slate-800" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} variant="line" />
        ))}
      </div>

      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div
          key={rowIdx}
          className="grid gap-4 p-4 border-b border-slate-800"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
        >
          {Array.from({ length: cols }).map((_, colIdx) => (
            <Skeleton key={colIdx} variant="line" />
          ))}
        </div>
      ))}
    </div>
  );
}
