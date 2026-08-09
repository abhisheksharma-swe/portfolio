/**
 * Enhanced Empty State Component — Contextual guidance with actionable CTAs
 */
"use client";

import React from "react";
import { MessageSquare, Plus, RefreshCw, Home } from "lucide-react";
import { Button } from "./button";

export interface EmptyStateProps {
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({
  icon: Icon = MessageSquare,
  title,
  description,
  action,
  secondaryAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {/* Icon */}
      <div className="mb-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-slate-700/20 p-6 border border-blue-500/20">
        <Icon className="h-12 w-12 mx-auto text-blue-400" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>

      {/* Description */}
      <p className="text-slate-400 max-w-sm mb-8">{description}</p>

      {/* Actions */}
      {action && (
        <Button
          onClick={action.onClick}
          className="mb-3"
          variant="primary"
        >
          {action.icon && <action.icon className="h-4 w-4 mr-2" />}
          {action.label}
        </Button>
      )}

      {secondaryAction && (
        <button
          onClick={secondaryAction.onClick}
          className="text-sm text-slate-400 hover:text-slate-300 transition-colors"
        >
          {secondaryAction.label}
        </button>
      )}
    </div>
  );
}

/**
 * Pre-built empty states for common scenarios
 */

export function EmptySkills({ onAdd }: { onAdd: () => void }) {
  return (
    <EmptyState
      icon={Plus}
      title="No Skills Yet"
      description="Start building your skills profile by adding your first skill. Showcase your expertise and proficiency levels."
      action={{
        label: "Add Your First Skill",
        onClick: onAdd,
        icon: Plus,
      }}
    />
  );
}

export function EmptyProjects({ onAdd }: { onAdd: () => void }) {
  return (
    <EmptyState
      icon={Plus}
      title="No Projects Yet"
      description="Showcase your work by adding your first project. Highlight your best work and technical achievements."
      action={{
        label: "Create a Project",
        onClick: onAdd,
        icon: Plus,
      }}
    />
  );
}

export function EmptyExperience({ onAdd }: { onAdd: () => void }) {
  return (
    <EmptyState
      icon={Plus}
      title="No Experience Yet"
      description="Build your professional timeline by adding your first role or experience. Share your career journey."
      action={{
        label: "Add Experience",
        onClick: onAdd,
        icon: Plus,
      }}
    />
  );
}

export function EmptyBlog({ onCreate, onAdd }: { onAdd?: () => void; onCreate?: () => void }) {
  return (
    <EmptyState
      icon={MessageSquare}
      title="No Blog Posts Yet"
      description="Share your thoughts and insights by writing your first blog post. Start your publishing journey today."
      action={{
        label: "Write a Post",
        onClick: onCreate || onAdd || (() => {}),
        icon: Plus,
      }}
    />
  );
}

export function SearchEmpty() {
  return (
    <EmptyState
      title="No Results Found"
      description="We couldn't find what you're looking for. Try adjusting your search terms or filters."
      action={{
        label: "Clear Search",
        onClick: () => window.location.reload(),
        icon: RefreshCw,
      }}
    />
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyState
      title="Something Went Wrong"
      description="An unexpected error occurred while loading this content. Please try again."
      action={{
        label: "Try Again",
        onClick: onRetry,
        icon: RefreshCw,
      }}
      secondaryAction={{
        label: "Go to Home",
        onClick: () => (window.location.href = "/"),
      }}
    />
  );
}

export function NoPermission() {
  return (
    <EmptyState
      title="Access Denied"
      description="You don't have permission to view this content. Contact an administrator if you believe this is an error."
      secondaryAction={{
        label: "Go to Home",
        onClick: () => (window.location.href = "/"),
      }}
    />
  );
}
