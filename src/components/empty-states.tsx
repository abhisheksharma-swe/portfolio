"use client";

import { Card } from "@/src/components/ui/card";
import {
  FileText,
  Briefcase,
  Code2,
  BookOpen,
  AlertCircle,
} from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <Card className="p-12 text-center">
      <div className="flex justify-center mb-4">
        {icon || (
          <AlertCircle className="w-12 h-12 text-slate-400 dark:text-slate-600" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400">{description}</p>
    </Card>
  );
}

export function EmptySkills() {
  return (
    <EmptyState
      icon={<Code2 className="w-12 h-12 text-slate-400" />}
      title="No Skills Added"
      description="Add your skills to showcase your expertise and proficiency levels"
    />
  );
}

export function EmptyProjects() {
  return (
    <EmptyState
      icon={<FileText className="w-12 h-12 text-slate-400" />}
      title="No Projects Yet"
      description="Start by adding your best projects and portfolio work"
    />
  );
}

export function EmptyExperience() {
  return (
    <EmptyState
      icon={<Briefcase className="w-12 h-12 text-slate-400" />}
      title="No Experience Added"
      description="Add your work history and professional experience"
    />
  );
}

export function EmptyBlog() {
  return (
    <EmptyState
      icon={<BookOpen className="w-12 h-12 text-slate-400" />}
      title="No Blog Posts"
      description="Start sharing your thoughts and expertise through blog posts"
    />
  );
}

export function EmptyAbout() {
  return (
    <div className="text-center py-12 px-6">
      <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-700 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        Add Your Title
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-2">
        Tell visitors what you do
      </p>
      <p className="text-slate-500 dark:text-slate-500 text-sm">
        Your profile information will appear here
      </p>
    </div>
  );
}
