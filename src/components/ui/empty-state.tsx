/**
 * EmptyState — Standardized empty / coming-soon UI
 * Used whenever a tab/section has no data
 */

import React from "react";
import { Layers } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function EmptyState({
  icon,
  title = "Content coming soon",
  subtitle = "Currently building this section — check back shortly.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center opacity-50">
      <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mb-4 text-zinc-500">
        {icon ?? <Layers className="w-5 h-5" />}
      </div>
      <p className="text-sm font-medium text-zinc-400">{title}</p>
      <p className="text-xs text-zinc-600 mt-1 max-w-xs">{subtitle}</p>
    </div>
  );
}
