"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Card } from "@/src/components/ui/card";
import { Spinner } from "@/src/components/ui/spinner";
import {
  FileText,
  Briefcase,
  Code2,
  MessageSquare,
  BookOpen,
} from "lucide-react";

interface DashboardStats {
  projects: number;
  experience: number;
  skills: number;
  messages: number;
  blogPosts: number;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
  }, [status]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projects, experience, skills, messages, blog] = await Promise.all([
          fetch("/api/projects").then((r) => r.json()),
          fetch("/api/experience").then((r) => r.json()),
          fetch("/api/skills").then((r) => r.json()),
          fetch("/api/contact-messages").then((r) => r.json()),
          fetch("/api/blog").then((r) => r.json()),
        ]);

        setStats({
          projects: Array.isArray(projects) ? projects.length : 0,
          experience: Array.isArray(experience) ? experience.length : 0,
          skills: Array.isArray(skills) ? skills.length : 0,
          messages: Array.isArray(messages) ? messages.length : 0,
          blogPosts: Array.isArray(blog) ? blog.length : 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };

    if (session) {
      fetchStats();
    }
  }, [session]);

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  const statCards = [
    {
      title: "Projects",
      value: stats?.projects ?? 0,
      icon: FileText,
      href: "/admin/projects",
      color: "slate",
    },
    {
      title: "Experience",
      value: stats?.experience ?? 0,
      icon: Briefcase,
      href: "/admin/experience",
      color: "blue",
    },
    {
      title: "Skills",
      value: stats?.skills ?? 0,
      icon: Code2,
      href: "/admin/skills",
      color: "green",
    },
    {
      title: "Messages",
      value: stats?.messages ?? 0,
      icon: MessageSquare,
      href: "/admin/messages",
      color: "amber",
    },
    {
      title: "Blog Posts",
      value: stats?.blogPosts ?? 0,
      icon: BookOpen,
      href: "/admin/blog",
      color: "purple",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Welcome back, {session?.user?.name?.split(" ")[0]}
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Here's an overview of your portfolio content
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <a key={stat.href} href={stat.href}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      {stat.title}
                    </p>
                    <p className="text-4xl font-bold text-slate-900 dark:text-white mt-2">
                      {stat.value}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <Icon className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                  </div>
                </div>
              </Card>
            </a>
          );
        })}
      </div>

      <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-900">
        <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
          Quick Tips
        </h2>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
          <li>• Keep your projects updated to showcase recent work</li>
          <li>• Add skills with proficiency levels for better visualization</li>
          <li>• Write blog posts to demonstrate your expertise</li>
          <li>• Monitor contact messages for potential opportunities</li>
        </ul>
      </Card>
    </div>
  );
}
