/**
 * Skill Bar Component
 * Animated skill proficiency bar
 */

"use client";

import React from "react";
import { cn } from "@/src/utils";

export interface SkillBarProps {
  name: string;
  proficiency: number;
  delay?: number;
}

const SkillBar: React.FC<SkillBarProps> = ({ name, proficiency, delay = 0 }) => {
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(proficiency);
    }, delay * 100);

    return () => clearTimeout(timer);
  }, [proficiency, delay]);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted-foreground">{proficiency}%</span>
      </div>
      <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-1000"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

export { SkillBar };
