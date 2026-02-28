import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 md:mb-12">
                    <div className="md:col-span-2">
                        <Link href="/" className="font-bold text-2xl tracking-tighter mb-4 inline-block">
                            Abhishek<span className="text-indigo-500">.</span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-sm mt-2">
                            Production-level Android Engineer & Full-Stack Developer building scalable interfaces and systems.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Navigation</h3>
                        <ul className="space-y-3">
                            <li><Link href="/about" className="text-muted-foreground hover:text-foreground text-sm transition-colors">About</Link></li>
                            <li><Link href="/services" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Services</Link></li>
                            <li><Link href="/contact" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Connect</h3>
                        <div className="flex gap-4">
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-secondary rounded-full">
                                <Github className="h-4 w-4" />
                                <span className="sr-only">GitHub</span>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-secondary rounded-full">
                                <Linkedin className="h-4 w-4" />
                                <span className="sr-only">LinkedIn</span>
                            </a>
                            <a href="mailto:abhishek@example.com" className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-secondary rounded-full">
                                <Mail className="h-4 w-4" />
                                <span className="sr-only">Email</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} Abhishek Sharma. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="/contact" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                        <Link href="/contact" className="hover:text-foreground transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
