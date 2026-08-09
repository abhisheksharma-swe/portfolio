/**
 * Skills Grid Component — Professional skill visualization with categories
 */
"use client";

import React from "react";
import { cn } from "@/src/utils";
import { Badge } from "./badge-status";
import { getProficiencyLevel, formatPercentage } from "@/src/utils/formatters";

export interface SkillItem {
  id: string;
  name: string;
  proficiency: number; // 0-100
  category?: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  yearsExperience?: number;
}

interface SkillsGridProps {
  skills: SkillItem[];
  groupByCategory?: boolean;
  columns?: 2 | 3 | 4;
  variant?: "card" | "bar" | "badge";
}

/**
 * Skill Bar with proficiency visualization
 */
function SkillBar({ skill }: { skill: SkillItem }) {
  const level = getProficiencyLevel(skill.proficiency);
  const Icon = skill.icon;

  return (
    <div className="group space-y-2 p-4 rounded-lg border border-slate-800 bg-gradient-to-br from-slate-900/50 to-slate-800/30 hover:border-blue-500/30 transition-all duration-200">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {Icon && <Icon className="h-4 w-4 text-blue-400 flex-shrink-0" />}
          <span className="font-medium text-sm text-white truncate">
            {skill.name}
          </span>
        </div>
        <span className="text-xs font-semibold text-blue-400 flex-shrink-0">
          {formatPercentage(skill.proficiency)}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500"
          style={{ width: `${skill.proficiency}%` }}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
        <span>{level}</span>
        {skill.yearsExperience && (
          <span>{skill.yearsExperience}y exp</span>
        )}
      </div>
    </div>
  );
}

/**
 * Skill Badge variant
 */
function SkillBadge({ skill }: { skill: SkillItem }) {
  const level = getProficiencyLevel(skill.proficiency);
  const variantMap = {
    "Advanced": "success",
    "Proficient": "primary",
    "Intermediate": "warning",
    "Beginner": "info",
  } as const;

  return (
    <Badge
      variant={variantMap[level] || "secondary"}
      className="px-3 py-1.5"
    >
      <span className="font-medium">{skill.name}</span>
      <span className="ml-2 text-xs opacity-70">
        {formatPercentage(skill.proficiency)}
      </span>
    </Badge>
  );
}

/**
 * Skill Card variant with more details
 */
function SkillCard({ skill }: { skill: SkillItem }) {
  const level = getProficiencyLevel(skill.proficiency);
  const Icon = skill.icon;

  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900/50 to-slate-800/30 p-5 hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative">
        {/* Icon */}
        {Icon && (
          <div className="mb-4 h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center border border-blue-500/20">
            <Icon className="h-5 w-5 text-blue-400" />
          </div>
        )}

        {/* Title and level */}
        <div className="mb-3">
          <h4 className="font-semibold text-white text-sm">{skill.name}</h4>
          <p className="text-xs text-blue-400 font-medium">{level}</p>
        </div>

        {/* Progress bar */}
        <div className="mb-3 h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
            style={{ width: `${skill.proficiency}%` }}
          />
        </div>

        {/* Footer with proficiency and experience */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="font-semibold text-blue-400">
            {formatPercentage(skill.proficiency)}
          </span>
          {skill.yearsExperience && (
            <span>{skill.yearsExperience}+ years</span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Main Skills Grid Component
 */
export function SkillsGrid({
  skills,
  groupByCategory = true,
  columns = 3,
  variant = "bar",
}: SkillsGridProps) {
  if (groupByCategory && skills.some((s) => s.category)) {
    const grouped = skills.reduce(
      (acc, skill) => {
        const category = skill.category || "Other";
        if (!acc[category]) acc[category] = [];
        acc[category].push(skill);
        return acc;
      },
      {} as Record<string, SkillItem[]>
    );

    return (
      <div className="space-y-8">
        {Object.entries(grouped).map(([category, catSkills]) => (
          <div key={category}>
            {/* Category header */}
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-slate-800">
              {category}
            </h3>

            {/* Skills grid */}
            <div
              className={`grid gap-4`}
              style={{
                gridTemplateColumns: `repeat(auto-fit, minmax(${columns === 4 ? "220px" : columns === 3 ? "280px" : "350px"}, 1fr))`,
              }}
            >
              {catSkills.map((skill) => (
                <SkillItemRenderer
                  key={skill.id}
                  skill={skill}
                  variant={variant}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Non-grouped grid
  return (
    <div
      className="grid gap-4"
      style={{
        gridTemplateColumns: `repeat(auto-fit, minmax(${columns === 4 ? "220px" : columns === 3 ? "280px" : "350px"}, 1fr))`,
      }}
    >
      {skills.map((skill) => (
        <SkillItemRenderer key={skill.id} skill={skill} variant={variant} />
      ))}
    </div>
  );
}

/**
 * Skill item renderer based on variant
 */
function SkillItemRenderer({
  skill,
  variant,
}: {
  skill: SkillItem;
  variant: "card" | "bar" | "badge";
}) {
  switch (variant) {
    case "card":
      return <SkillCard skill={skill} />;
    case "badge":
      return <SkillBadge skill={skill} />;
    case "bar":
    default:
      return <SkillBar skill={skill} />;
  }
}

/**
 * Skill Statistics Component
 */
export function SkillStats({ skills }: { skills: SkillItem[] }) {
  const avgProficiency = Math.round(
    skills.reduce((sum, s) => sum + s.proficiency, 0) / skills.length
  );
  const expertCount = skills.filter((s) => s.proficiency >= 80).length;
  const totalYears = Math.max(
    ...skills.map((s) => s.yearsExperience || 0)
  );

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="p-4 rounded-lg border border-slate-800 bg-slate-900/30 text-center">
        <div className="text-2xl font-bold text-blue-400">{expertCount}</div>
        <div className="text-xs text-slate-500 mt-1">Expert Skills</div>
      </div>

      <div className="p-4 rounded-lg border border-slate-800 bg-slate-900/30 text-center">
        <div className="text-2xl font-bold text-emerald-400">
          {formatPercentage(avgProficiency)}
        </div>
        <div className="text-xs text-slate-500 mt-1">Avg Proficiency</div>
      </div>

      <div className="p-4 rounded-lg border border-slate-800 bg-slate-900/30 text-center">
        <div className="text-2xl font-bold text-purple-400">{totalYears}+</div>
        <div className="text-xs text-slate-500 mt-1">Years Experience</div>
      </div>
    </div>
  );
}
