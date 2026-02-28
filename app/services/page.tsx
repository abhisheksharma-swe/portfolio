"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Smartphone, BrainCircuit, Server, Cog, ArrowRight, CheckCircle } from "lucide-react"

const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const services = [
    {
        icon: <Smartphone className="h-10 w-10 text-indigo-500" />,
        title: "Native Android App Development",
        desc: "End-to-end native Android solutions utilizing Kotlin, Jetpack Compose, and clean architecture (MVVM).",
        timeline: "4-8 Weeks",
        stack: "Kotlin, Compose, Room, Retrofit",
        idealFor: "Startups & Enterprises looking for robust mobile presences."
    },
    {
        icon: <BrainCircuit className="h-10 w-10 text-purple-500" />,
        title: "AI Integration in Mobile Apps",
        desc: "Implement machine learning models natively on-device for lower latency and offline capabilities.",
        timeline: "2-5 Weeks",
        stack: "TensorFlow Lite, ML Kit, OpenCV",
        idealFor: "Products needing computer vision, NLP, or predictive features."
    },
    {
        icon: <Server className="h-10 w-10 text-emerald-500" />,
        title: "Backend API Development",
        desc: "High performance, rate-limited RESTful APIs built to serve complex mobile and web frontends.",
        timeline: "3-6 Weeks",
        stack: "Node.js, Express, Next.js, Prisma, SQL",
        idealFor: "Apps scaling past Firebase or needing custom backend logic."
    },
    {
        icon: <Cog className="h-10 w-10 text-amber-500" />,
        title: "App Architecture Consulting",
        desc: "Codebase review, technical debt reduction, and architecture scaling recommendations.",
        timeline: "1-2 Weeks",
        stack: "System Design, Clean Code, CI/CD",
        idealFor: "Founders stuck with legacy code struggling to add new features."
    }
]

export default function Services() {
    return (
        <div className="flex flex-col items-center py-20">
            <motion.section
                className="w-full max-w-4xl px-4 text-center mt-12 mb-20"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
            >
                <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Professional Services</motion.h1>
                <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                    From concept to production. Specialized engineering services for products that scale securely.
                </motion.p>
            </motion.section>

            <section className="w-full container mx-auto px-4 max-w-5xl mb-24">
                <motion.div
                    className="grid md:grid-cols-2 gap-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    {services.map((svc, idx) => (
                        <motion.div key={idx} variants={fadeIn}>
                            <Card className="h-full glass hover:border-indigo-500/50 transition-colors flex flex-col group relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CardContent className="p-8 flex-1 flex flex-col">
                                    <div className="mb-6 bg-accent/50 w-20 h-20 rounded-2xl flex items-center justify-center">
                                        {svc.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3">{svc.title}</h3>
                                    <p className="text-muted-foreground mb-6 leading-relaxed flex-1">{svc.desc}</p>

                                    <div className="space-y-4 pt-6 border-t border-border/50 text-sm">
                                        <div className="flex justify-between items-center">
                                            <span className="font-semibold text-foreground">Stack:</span>
                                            <span className="text-muted-foreground text-right">{svc.stack}</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-accent/30 p-3 rounded-lg">
                                            <span className="font-semibold text-foreground flex items-center gap-2">
                                                <CheckCircle className="h-4 w-4 text-green-500" /> Ideal For:
                                            </span>
                                            <span className="text-muted-foreground text-right max-w-[50%] leading-tight">{svc.idealFor}</span>
                                        </div>
                                    </div>

                                    <div className="mt-8">
                                        <Button asChild variant="outline" className="w-full h-12 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                            <Link href={`/contact?service=${encodeURIComponent(svc.title)}`}>Request Service <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
        </div>
    )
}
