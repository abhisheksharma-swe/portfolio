"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, Smartphone, Server, Cpu, Layers } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-20 pb-16 overflow-hidden">
        {/* Background gradient flares */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

        <div className="container mx-auto px-4 flex flex-col items-center text-center max-w-5xl z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.div variants={fadeIn} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-500 text-sm font-medium backdrop-blur-md">
              Available for New Opportunities 🚀
            </motion.div>

            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground">
              Building Scalable <br className="hidden md:block" />
              <span className="text-gradient">Android & AI-Powered</span> Applications
            </motion.h1>

            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl px-4">
              Production-ready mobile systems engineered with clean architecture. I turn complex problems into elegant, high-performance solutions.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4">
              <Button asChild variant="gradient" size="lg" className="rounded-xl h-14 px-8 text-md font-semibold">
                <Link href="#projects">View Projects <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl h-14 px-8 text-md font-semibold bg-background/50 backdrop-blur-sm border-white/10 hover:bg-accent/50">
                <Link href="/contact">Hire Me</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-24 w-full bg-accent/30 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">The Stack That Powers It All</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Industry-standard tools focused on performance, scalability, and maintainability.</p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              { icon: <Smartphone className="h-8 w-8 mb-4 text-indigo-500" />, title: "Android Dev", stack: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "Retrofit"] },
              { icon: <Cpu className="h-8 w-8 mb-4 text-purple-500" />, title: "AI/ML Integration", stack: ["TensorFlow Lite", "ML Kit", "On-Device Inference", "Python"] },
              { icon: <Server className="h-8 w-8 mb-4 text-emerald-500" />, title: "Backend Systems", stack: ["Node.js", "Express", "Next.js", "PostgreSQL", "Prisma"] },
              { icon: <Layers className="h-8 w-8 mb-4 text-amber-500" />, title: "DevOps & Config", stack: ["Git", "Docker", "Firebase", "CI/CD Pipeline"] },
            ].map((category, index) => (
              <motion.div key={index} variants={fadeIn}>
                <Card className="h-full bg-card hover:border-indigo-500/50 transition-colors">
                  <CardContent className="pt-8 flex flex-col h-full">
                    {category.icon}
                    <h3 className="font-semibold text-xl mb-4">{category.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {category.stack.map(tech => (
                        <Badge key={tech} variant="secondary" className="bg-secondary/50 font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects (Placeholder for real data) */}
      <section id="projects" className="py-24 w-full">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Featured Work</h2>
              <p className="text-muted-foreground max-w-xl">A selection of production-grade applications highlighting architecture and problem-solving.</p>
            </div>
            <Button asChild variant="link" className="hidden md:flex">
              <Link href="/contact">Ready to build? →</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Add your own featured projects here */}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 w-full bg-indigo-500/5 dark:bg-indigo-500/10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Badge variant="outline" className="mb-6 font-normal border-indigo-500/30 text-indigo-500">Core Principles</Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Engineering for Production.</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-12">
            I don't just write code; I design systems. Whether it's gracefully handling network drops handling API failures, implementing clean MVVM architectures, or optimizing database queries, my focus is always on creating resilient, scalable products.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            {[
              "Clean Architecture",
              "Error Handling Mindset",
              "Testing Strategy",
              "Scalability Planning"
            ].map(item => (
              <div key={item} className="p-4 bg-background rounded-xl border border-border/50 text-center font-medium shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal CTA */}
      <section className="py-32 w-full">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Let's Build Something Scalable.</h2>
          <p className="text-xl text-muted-foreground mb-10">Have a challenging project or looking for an Android/Backend engineer to join your team?</p>
          <Button asChild variant="gradient" size="lg" className="rounded-xl h-14 px-10 text-lg">
            <Link href="/contact">Start a Conversation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
