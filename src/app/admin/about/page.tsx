"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Spinner } from "@/src/components/ui/spinner";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Save } from "lucide-react";

interface About {
  id: string;
  title: string;
  description: string;
  bio: string;
  profileImage?: string;
  resume?: string;
  updatedAt: string;
}

export default function AboutPage() {
  const { status } = useSession();

  const [about, setAbout] = useState<About | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    bio: "",
    profileImage: "",
    resume: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
  }, [status]);

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      const res = await fetch("/api/about");
      const data = await res.json();

      if (data.id) {
        setAbout(data);

        setFormData({
          title: data.title,
          description: data.description,
          bio: data.bio,
          profileImage: data.profileImage || "",
          resume: data.resume || "",
        });
      }
    } catch (error) {
      console.error("Failed to fetch about:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const res = await fetch("/api/about", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: about?.id,
          ...formData,
        }),
      });

      if (res.ok) {
        await fetchAbout();
      } else {
        const errorData = await res.json().catch(() => null);
        console.error("Failed to save about:", errorData || res.statusText);
      }
    } catch (error) {
      console.error("Failed to save about:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          About You
        </h1>

        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Edit your personal information and bio
        </p>
      </div>

      {/* Form */}
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Professional Title */}
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-1">
              Professional Title
            </label>

            <Input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  title: e.target.value,
                })
              }
              className="text-slate-900 dark:text-white"
              placeholder="e.g., Full Stack Developer"
              required
            />

            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Your main professional title displayed at the top
            </p>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-1">
              Short Description
            </label>

            <Input
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
              className="text-slate-900 dark:text-white"
              placeholder="Brief description of what you do"
              required
            />

            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              One-liner about your expertise
            </p>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-1">
              Bio
            </label>

            <Textarea
              value={formData.bio}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  bio: e.target.value,
                })
              }
              className="text-slate-900 dark:text-white"
              placeholder="Write a detailed bio about yourself..."
              required
              rows={6}
            />

            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Your detailed biography displayed in the about section
            </p>
          </div>

          {/* Profile Image */}
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-1">
              Profile Image URL
            </label>

            <Input
              type="url"
              value={formData.profileImage}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  profileImage: e.target.value,
                })
              }
              className="text-slate-900 dark:text-white"
              placeholder="https://..."
            />

            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Your professional profile picture
            </p>
          </div>

          {/* Resume */}
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-1">
              Resume URL
            </label>

            <Input
              type="url"
              value={formData.resume}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  resume: e.target.value,
                })
              }
              className="text-slate-900 dark:text-white"
              placeholder="https://..."
            />

            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Link to your resume PDF
            </p>
          </div>

          {/* Last Updated */}
          {about && (
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Last updated:{" "}
              {new Date(about.updatedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}

          {/* Save */}
          <Button
            type="submit"
            disabled={isSaving}
            className="bg-green-600 hover:bg-green-700 text-white w-full"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>

        </form>
      </Card>
    </div>
  );
}