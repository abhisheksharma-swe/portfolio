import { z } from 'zod';

// Skill validation
export const SkillSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Skill name is required').max(100),
  category: z.string().min(1, 'Category is required').max(50),
  proficiency: z.number().min(0).max(100),
  yearsOfExperience: z.number().min(0).max(70).optional(),
  order: z.number().int().nonnegative().optional(),
});

export type SkillInput = z.infer<typeof SkillSchema>;

// Experience validation
export const ExperienceSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Job title is required').max(200),
  company: z.string().min(1, 'Company name is required').max(200),
  location: z.string().max(200).optional(),
  description: z.string().min(10, 'Description must be at least 10 characters').max(5000),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  isCurrently: z.boolean().optional().default(false),
  order: z.number().int().nonnegative().optional(),
});

export type ExperienceInput = z.infer<typeof ExperienceSchema>;

// Project validation
export const ProjectSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Project title is required').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters').max(5000),
  image: z.string().url('Invalid image URL').optional(),
  technologies: z.array(z.string()).optional().default([]),
  liveUrl: z.string().url('Invalid live URL').optional(),
  githubUrl: z.string().url('Invalid GitHub URL').optional(),
  featured: z.boolean().optional().default(false),
  order: z.number().int().nonnegative().optional(),
});

export type ProjectInput = z.infer<typeof ProjectSchema>;

// Contact Message validation
export const ContactMessageSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(10000),
  phone: z.string().max(20).optional(),
});

export type ContactMessageInput = z.infer<typeof ContactMessageSchema>;

// Contact Message Update validation
export const ContactMessageUpdateSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  status: z.enum(['unread', 'read', 'replied']).optional(),
});

export type ContactMessageUpdateInput = z.infer<typeof ContactMessageUpdateSchema>;

// Blog Post validation
export const BlogPostSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Blog title is required').max(500),
  slug: z.string().min(1, 'Slug is required').max(200),
  content: z.string().min(50, 'Content must be at least 50 characters').max(100000),
  excerpt: z.string().max(500).optional(),
  image: z.string().url('Invalid image URL').optional(),
  published: z.boolean().optional().default(false),
  publishedAt: z.coerce.date().optional(),
});

export type BlogPostInput = z.infer<typeof BlogPostSchema>;

// About section validation
export const AboutSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().min(10).max(2000),
  bio: z.string().min(10).max(5000),
  profileImage: z.string().url('Invalid profile image URL').optional(),
  resume: z.string().url('Invalid resume URL').optional(),
});

export type AboutInput = z.infer<typeof AboutSchema>;

// Generic DELETE validation
export const DeleteSchema = z.object({
  id: z.string().min(1, 'ID is required'),
});

export type DeleteInput = z.infer<typeof DeleteSchema>;
