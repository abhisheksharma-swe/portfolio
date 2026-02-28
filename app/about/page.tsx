"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, ChevronRight } from "lucide-react";

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

export default function About() {
    return (
        <div className="flex flex-col items-center py-20">
            <motion.section
                className="w-full max-w-4xl px-4 text-center mt-12 mb-20"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
            >
                <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">About Me</motion.h1>
                <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                    I'm a system-thinking engineer bridging the gap between mobile architecture and scalable backends.
                </motion.p>
                <motion.div variants={fadeIn}>
                    <Button variant="gradient" className="rounded-full shadow-lg h-12 px-6">
                        <Download className="mr-2 h-5 w-5" /> Download Resume
                    </Button>
                </motion.div>
            </motion.section>

            {/* Journey Timeline */}
            <section className="w-full bg-accent/30 py-24 border-y border-border/50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="text-3xl font-bold mb-12 text-center">Journey & Experience</h2>
                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-indigo-500/50 before:to-transparent">

                        {[
                            { year: "2023 - Present", title: "Freelance & Product Hunt", desc: "Building scalable production MVP solutions for international clients using full-stack frameworks and native Android tech." },
                            { year: "2022 - 2023", title: "Android Internship Search & Learning", desc: "Deep dive into clean architecture (MVVM), offline-first apps (Room), and efficient API integrations (Retrofit)." },
                            { year: "2021 - 2022", title: "AI/ML Integration Focus", desc: "Bridged Python inference models with Mobile interfaces utilizing TensorFlow Lite & ML Kit for on-device processing." },
                            { year: "2019 - 2023", title: "Computer Engineering", desc: "Solidified foundation in Data Structures, Algorithms, OS, and Database Systems handling." },
                        ].map((step, index) => (
                            <motion.div
                                key={index}
                                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeIn}
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-indigo-500/20 text-indigo-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 backdrop-blur-md z-10">
                                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl glass-card hover:border-indigo-500/30 transition-colors">
                                    <div className="flex items-center justify-between mb-1">
                                        <h3 className="font-bold text-lg">{step.title}</h3>
                                    </div>
                                    <time className="block text-sm font-medium text-indigo-500 mb-2">{step.year}</time>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Skills Deep Breakdown */}
            <section className="py-24 w-full container mx-auto px-4 max-w-5xl">
                <h2 className="text-3xl font-bold mb-12 text-center">Skills Deep Breakdown</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="glass border-border/50">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><ChevronRight className="text-indigo-500" /> Why MVVM?</h3>
                            <p className="text-muted-foreground">It natively decouples logic from the UI. Utilizing ViewModels and LiveData/StateFlow prevents memory leaks and survives configuration changes cleanly in Android frameworks.</p>
                        </CardContent>
                    </Card>

                    <Card className="glass border-border/50">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><ChevronRight className="text-purple-500" /> Handling Failures</h3>
                            <p className="text-muted-foreground">Network drops happen. I implement robust interceptors, exponential backoff retries, and offline-caching strategies using Room and Redis for seamless experiences.</p>
                        </CardContent>
                    </Card>

                    <Card className="glass border-border/50">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><ChevronRight className="text-emerald-500" /> State Management</h3>
                            <p className="text-muted-foreground">Centralizing state reduces UI bugs. I strictly manage UI states (Loading, Success, Error) to ensure deterministic rendering loops with Jetpack Compose or React Hooks.</p>
                        </CardContent>
                    </Card>

                    <Card className="glass border-border/50">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><ChevronRight className="text-amber-500" /> Architecture Philosophy</h3>
                            <p className="text-muted-foreground">Code is read 10x more than written. Abstraction layers, SOLID principles, and clean interfaces prevent future technical debt when rapidly pivoting.</p>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    )
}
