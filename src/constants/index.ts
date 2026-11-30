/**
 * Application constants and configuration
 */

export const SITE_CONFIG = {
  name: "Abhishek Sharma",
  title: "Android Developer | Kotlin & Jetpack Compose",
  description: "Abhishek Sharma, Android Developer in Mumbai. Production Kotlin and Jetpack Compose apps, Spring Boot APIs and on-device AI.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "abhi.official7058@gmail.com",
  currency: "USD",
  locale: "en-US",
} as const;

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

export const TOOLS = [
  { name: "Android Studio", category: "editor" as const, icon: "android" },
  { name: "Git", category: "devtool" as const, icon: "git" },
  { name: "GitHub", category: "platform" as const, icon: "github" },
  { name: "Postman", category: "devtool" as const, icon: "postman" },
  { name: "Docker", category: "devtool" as const, icon: "docker" },
  { name: "Firebase", category: "platform" as const, icon: "firebase" },
] as const;

export const RESOURCES = [
  { name: "Android Developers", url: "https://developer.android.com", description: "Official Android documentation and guides.", type: "docs" as const },
  { name: "roadmap.sh", url: "https://roadmap.sh", description: "Developer roadmaps for every learning path.", type: "docs" as const },
  { name: "Udemy", url: "https://udemy.com", description: "Online courses for technical skills.", type: "course" as const },
  { name: "fast.ai", url: "https://fast.ai", description: "Practical deep learning for developers.", type: "course" as const },
  { name: "dev.to", url: "https://dev.to", description: "Developer community articles and discussions.", type: "community" as const },
  { name: "GitHub", url: "https://github.com", description: "Open source projects and collaboration.", type: "community" as const },
] as const;

export const ANIMATION_TIMINGS = {
  short: 0.15,
  normal: 0.25,
  long: 0.4,
  veryLong: 0.6,
} as const;
