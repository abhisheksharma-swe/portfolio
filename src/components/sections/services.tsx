/**
 * Services Section Component
 */

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Cpu, Server, Layers } from "lucide-react";
import { SectionTitle } from "@/src/components/ui/section-title";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { containerVariants, itemVariants } from "@/src/animations";

const SERVICES = [
  {
    id: "android",
    title: "Android Development",
    description:
      "Build high-performance, scalable Android applications with clean architecture.",
    icon: Smartphone,
    features: ["Kotlin & Jetpack Compose", "MVVM Pattern", "Real-time Sync", "Offline-First"],
    price: "Starting at $5K",
  },
  {
    id: "ai-ml",
    title: "AI/ML Integration",
    description:
      "Integrate cutting-edge AI models into mobile and web applications.",
    icon: Cpu,
    features: ["On-Device Inference", "TensorFlow Lite", "ML Kit", "Custom Training"],
    price: "Starting at $8K",
  },
  {
    id: "backend",
    title: "Backend Systems",
    description:
      "Design and build scalable backend infrastructure with Node.js and PostgreSQL.",
    icon: Server,
    features: ["REST API Design", "Database Optimization", "Real-time Systems", "Microservices"],
    price: "Starting at $6K",
  },
  {
    id: "full-stack",
    title: "Full-Stack Solutions",
    description: "End-to-end product development from design to deployment.",
    icon: Layers,
    features: ["Architecture Design", "Performance Optimization", "DevOps Setup", "Cloud Deploy"],
    price: "Custom Pricing",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto space-y-16">
        <SectionTitle
          subtitle="My Expertise"
          title="Services I Offer"
          description="From mobile apps to full-stack systems, I provide comprehensive development solutions tailored to your needs."
        />

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.id} variants={itemVariants}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                        <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <Badge variant="outline" size="sm">
                        {service.price}
                      </Badge>
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
