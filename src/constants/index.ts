/**
 * Application constants and configuration
 */

export const SITE_CONFIG = {
  name: "Abhishek Sharma",
  title: "Android & AI Developer",
  description: "Production-ready mobile systems engineered with clean architecture. I turn complex problems into elegant, high-performance solutions.",
  url: "https://abhishek-portfolio.dev",
  email: "hello@abhishek.dev",
  phone: "+91 XXXXXXXXXX",
  currency: "USD",
  locale: "en-US",
} as const;

export const SKILLS = [
  // Mobile / Android
  { name: "Kotlin", category: "Mobile" as const, proficiency: 95, years: 5 },
  { name: "Jetpack Compose", category: "Mobile" as const, proficiency: 92, years: 3 },
  { name: "MVVM Architecture", category: "Mobile" as const, proficiency: 95, years: 4 },
  { name: "Room Database", category: "Mobile" as const, proficiency: 90, years: 4 },
  { name: "Retrofit", category: "Mobile" as const, proficiency: 92, years: 5 },
  { name: "Coroutines", category: "Mobile" as const, proficiency: 90, years: 3 },
  // Frontend
  { name: "React", category: "Frontend" as const, proficiency: 95, years: 4 },
  { name: "TypeScript", category: "Frontend" as const, proficiency: 93, years: 3 },
  { name: "Tailwind CSS", category: "Frontend" as const, proficiency: 95, years: 2 },
  { name: "Next.js", category: "Frontend" as const, proficiency: 90, years: 2 },
  // Backend
  { name: "Node.js", category: "Backend" as const, proficiency: 90, years: 3 },
  { name: "PostgreSQL", category: "Backend" as const, proficiency: 88, years: 3 },
  { name: "Express.js", category: "Backend" as const, proficiency: 90, years: 3 },
  { name: "Redis", category: "Backend" as const, proficiency: 80, years: 2 },
  { name: "Prisma", category: "Backend" as const, proficiency: 85, years: 2 },
  // AI/ML
  { name: "TensorFlow Lite", category: "AI/ML" as const, proficiency: 85, years: 2 },
  { name: "ML Kit", category: "AI/ML" as const, proficiency: 87, years: 2 },
  { name: "Python", category: "AI/ML" as const, proficiency: 85, years: 3 },
  { name: "LangChain", category: "AI/ML" as const, proficiency: 78, years: 1 },
  // DevOps
  { name: "Docker", category: "DevOps" as const, proficiency: 85, years: 2 },
  { name: "Git", category: "DevOps" as const, proficiency: 95, years: 5 },
  { name: "Firebase", category: "DevOps" as const, proficiency: 88, years: 3 },
  { name: "GitHub Actions", category: "DevOps" as const, proficiency: 80, years: 2 },
] as const;

export const EXPERIENCES = [
  // Internships
  {
    id: "1",
    type: "internship" as const,
    role: "Android Developer Intern",
    company: "AI Virelity Solutions Pvt. Ltd.",
    location: "Remote",
    period: { start: "Dec 2025", end: "Feb 2026" },
    description: "Worked on production Android features with Kotlin and Jetpack Compose.",
    achievements: [
      "Reduced app crash rate by 90% through rigorous testing and error handling",
      "Implemented MVVM architecture reducing code complexity by 40%",
      "Led migration from Java to Kotlin, improving code efficiency",
    ],
  },
  {
    id: "2",
    type: "internship" as const,
    role: "Full-Stack Developer Intern",
    company: "Aspiring Solutions Pvt. Ltd.",
    location: "Hybrid",
    period: { start: "Oct 2024", end: "Dec 2024" },
    description: "Built and maintained production-grade web and mobile applications.",
    achievements: [
      "Developed REST APIs handling 10K+ daily requests",
      "Implemented real-time features using WebSocket",
      "Optimized database queries reducing response time by 60%",
    ],
  },
  // Communities
  {
    id: "3",
    type: "community" as const,
    role: "Open Source Contributor",
    company: "GitHub Community",
    location: "Remote",
    period: { start: "2023", end: "Present" },
    description: "Active contributor to open source Android and web projects.",
    achievements: [
      "Contributed to 10+ open source repositories",
      "Reviewed PRs and helped onboard new contributors",
    ],
  },
  // Interview Experience
  {
    id: "4",
    type: "interview" as const,
    role: "SWE Interview",
    company: "Top Tech Company",
    location: "Remote",
    period: { start: "2024", end: "2024" },
    description: "Cleared multiple rounds including DSA, system design, and cultural fit.",
    achievements: [
      "Cleared DSA round — 3 out of 4 problems",
      "System design: discussed microservices and caching strategies",
    ],
  },
] as const;

export const PROJECTS = [
  {
    id: "1",
    category: "featured" as const,
    title: "E-Commerce Mobile App",
    description: "A production-grade Android app with real-time inventory sync, offline browsing, and secure payments.",
    tags: ["Kotlin", "Jetpack Compose", "Room", "Firebase"],
    link: "#",
    github: "#",
    featured: true,
    year: 2024,
    impact: "10K+ downloads, 4.8★ rating",
  },
  {
    id: "2",
    category: "featured" as const,
    title: "AI-Powered Chat App",
    description: "Chat application with AI-driven smart replies, sentiment analysis, and real-time messaging.",
    tags: ["React", "Node.js", "TensorFlow Lite", "WebSocket"],
    link: "#",
    github: "#",
    featured: true,
    year: 2024,
    impact: "Real-time for 5K+ users",
  },
  {
    id: "3",
    category: "mvp" as const,
    title: "Workout Tracking System",
    description: "Fitness tracking platform with ML-based form detection and progress analytics.",
    tags: ["Android", "ML Kit", "Python", "PostgreSQL"],
    link: "#",
    github: "#",
    featured: false,
    year: 2023,
    impact: "50K+ active users",
  },
  {
    id: "4",
    category: "mvp" as const,
    title: "Cloud Management Dashboard",
    description: "Enterprise dashboard for managing cloud resources with real-time monitoring and alerts.",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "AWS"],
    link: "#",
    github: "#",
    featured: true,
    year: 2023,
    impact: "Powers 100+ companies",
  },
  {
    id: "5",
    category: "experimental" as const,
    title: "LLM Fine-Tuning Playground",
    description: "Experimental tool for fine-tuning small language models on custom datasets and testing outputs.",
    tags: ["Python", "LangChain", "FastAPI"],
    link: "#",
    github: "#",
    featured: false,
    year: 2024,
    impact: "Personal research project",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    id: "1",
    type: "win" as const,
    title: "Hackathon Winner",
    description: "Won 1st place at a 24-hour national hackathon building an AI triage assistant.",
    icon: "trophy",
    year: 2024,
  },
  {
    id: "2",
    type: "certificate" as const,
    title: "Google Android Developer",
    description: "Certified Android developer by Google. Covers Kotlin, Compose, and Jetpack.",
    icon: "badge",
    year: 2023,
  },
  {
    id: "3",
    type: "certificate" as const,
    title: "AWS Cloud Practitioner",
    description: "Foundational certification validating cloud architecture and AWS services knowledge.",
    icon: "badge",
    year: 2024,
  },
  {
    id: "4",
    type: "win" as const,
    title: "Smart India Hackathon",
    description: "Selected as a national finalist for SIH 2023 — solving healthcare logistics.",
    icon: "trophy",
    year: 2023,
  },
  {
    id: "5",
    type: "accomplishment" as const,
    title: "10K+ App Downloads",
    description: "E-Commerce mobile app crossed 10,000 organic downloads on the Play Store.",
    icon: "star",
    year: 2024,
  },
  {
    id: "6",
    type: "accomplishment" as const,
    title: "Open Source Milestone",
    description: "Crossed 100 GitHub contributions in a single year across 5+ repositories.",
    icon: "code",
    year: 2024,
  },
] as const;

export const TOOLS = [
  { name: "VS Code", category: "editor" as const, icon: "vscode" },
  { name: "Android Studio", category: "editor" as const, icon: "android" },
  { name: "Git", category: "devtool" as const, icon: "git" },
  { name: "Postman", category: "devtool" as const, icon: "postman" },
  { name: "Docker", category: "devtool" as const, icon: "docker" },
  { name: "Figma", category: "devtool" as const, icon: "figma" },
  { name: "GitHub", category: "platform" as const, icon: "github" },
  { name: "Firebase", category: "platform" as const, icon: "firebase" },
  { name: "Vercel", category: "platform" as const, icon: "vercel" },
  { name: "Linear", category: "platform" as const, icon: "linear" },
] as const;

export const RESOURCES = [
  { name: "Android Developers", url: "https://developer.android.com", description: "Official Android documentation and guides.", type: "docs" as const },
  { name: "roadmap.sh", url: "https://roadmap.sh", description: "Developer roadmaps for every learning path.", type: "docs" as const },
  { name: "Udemy", url: "https://udemy.com", description: "Online courses for technical skills.", type: "course" as const },
  { name: "fast.ai", url: "https://fast.ai", description: "Practical deep learning for developers.", type: "course" as const },
  { name: "dev.to", url: "https://dev.to", description: "Developer community articles and discussions.", type: "community" as const },
  { name: "GitHub", url: "https://github.com", description: "Open source projects and collaboration.", type: "community" as const },
] as const;

export const SERVICES = [
  {
    id: "android",
    title: "Android Development",
    description: "Build scalable, production-grade Android applications with clean architecture.",
    icon: "smartphone",
    features: ["Kotlin & Jetpack Compose", "MVVM Pattern", "Real-time Sync", "Offline-First Design"],
  },
  {
    id: "ai-ml",
    title: "AI/ML Integration",
    description: "Integrate cutting-edge AI models into mobile and web applications.",
    icon: "cpu",
    features: ["On-Device Inference", "TensorFlow Lite", "ML Kit", "Custom Models"],
  },
  {
    id: "backend",
    title: "Backend Systems",
    description: "Design and build scalable backend infrastructure with Node.js.",
    icon: "server",
    features: ["REST API Design", "Database Optimization", "Real-time Systems", "Microservices"],
  },
] as const;

export const ANIMATION_TIMINGS = {
  short: 0.15,
  normal: 0.25,
  long: 0.4,
  veryLong: 0.6,
} as const;
