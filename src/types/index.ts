/**
 * Type definitions for the application
 */

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "Mobile" | "AI/ML" | "DevOps" | "Tools";
  proficiency: number; // 0-100
  years?: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  featured: boolean;
  year: number;
  impact?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: {
    start: string;
    end: string | "Present";
  };
  description: string;
  achievements: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
  rating: number;
}

export interface NavLink {
  name: string;
  href: string;
  icon?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface Toast {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  description?: string;
  duration?: number;
}
