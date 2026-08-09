/**
 * Contact Section — Reference: yash-chavan.vercel.app/contact
 * "Get In Touch" split heading, two-column: form left, social links right
 */

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, MapPin } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/src/components/ui/toast";
import { contactService } from "@/src/services";
import { SITE_CONFIG } from "@/src/constants";
import { useSubmit } from "@/src/hooks/use-submit";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const SOCIAL_LINKS = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Mail, label: "Email", href: `mailto:${SITE_CONFIG.email}` },
  { icon: MapPin, label: "Location", href: "#" },
];

export function ContactSection() {
  const { addToast } = useToast();
  const { submit, loading, error: submitError, reset } = useSubmit({
    onSuccess: () => {
      addToast({
        type: "success",
        title: "Message Sent!",
        description: "I'll get back to you as soon as possible.",
        duration: 4000,
      });
    },
    onError: (error) => {
      addToast({
        type: "error",
        title: "Error",
        description: error.message || "Failed to send message",
        duration: 4000,
      });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: resetForm,
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await submit(async () => {
        const response = await contactService.sendMessage(data);
        if (!response.success) {
          throw new Error(response.error || "Failed to send message");
        }
        resetForm();
        return response;
      });
    } catch (error) {
      // Error is handled by useSubmit onError callback
    }
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-100">Get In </span>
            <span className="text-blue-500">Touch</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {submitError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
                  {submitError.message}
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">Your Name</label>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 focus:border-blue-500 focus:outline-none text-zinc-100 placeholder-zinc-500 text-sm transition-colors"
                  {...register("name")}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">Your Email</label>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 focus:border-blue-500 focus:outline-none text-zinc-100 placeholder-zinc-500 text-sm transition-colors"
                  {...register("email")}
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">Subject</label>
                <input
                  type="text"
                  placeholder="What's this about?"
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 focus:border-blue-500 focus:outline-none text-zinc-100 placeholder-zinc-500 text-sm transition-colors"
                  {...register("subject")}
                />
                {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">Your Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 focus:border-blue-500 focus:outline-none text-zinc-100 placeholder-zinc-500 text-sm transition-colors resize-none"
                  {...register("message")}
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending…" : "Send Message"}
                {!loading && <Send className="w-4 h-4" />}
              </button>
            </form>
          </motion.div>

          {/* Right: Connect with me */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <div className="glass-card rounded-xl p-6 h-full space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-zinc-100 mb-1">Connect With Me</h3>
                <p className="text-sm text-zinc-400">{SITE_CONFIG.email}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-zinc-400 mb-4">Follow Me</p>
                <div className="grid grid-cols-2 gap-3">
                  {SOCIAL_LINKS.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-blue-500/40 hover:text-blue-400 text-zinc-300 text-sm font-medium transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                        {s.label}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 text-sm text-zinc-500 space-y-1">
                <p><span className="text-zinc-400 font-medium">Response time:</span> Typically within 24 hours</p>
                <p><span className="text-zinc-400 font-medium">Availability:</span> Open for freelance &amp; collaborations</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
