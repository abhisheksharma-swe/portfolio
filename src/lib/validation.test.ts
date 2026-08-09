import { describe, it, expect } from '@jest/globals';
import {
  SkillSchema,
  ProjectSchema,
  ContactMessageSchema,
  ExperienceSchema,
  BlogPostSchema,
} from '@/src/lib/validation';
import { ZodError } from 'zod';

describe('API Validation Schemas', () => {
  describe('SkillSchema', () => {
    it('should validate a correct skill object', () => {
      const validSkill = {
        name: 'React',
        category: 'Frontend',
        proficiency: 85,
        yearsOfExperience: 3,
      };
      expect(() => SkillSchema.parse(validSkill)).not.toThrow();
    });

    it('should reject skill with missing name', () => {
      const invalidSkill = {
        category: 'Frontend',
        proficiency: 85,
      };
      expect(() => SkillSchema.parse(invalidSkill)).toThrow(ZodError);
    });

    it('should reject skill with invalid proficiency', () => {
      const invalidSkill = {
        name: 'React',
        category: 'Frontend',
        proficiency: 150, // > 100
      };
      expect(() => SkillSchema.parse(invalidSkill)).toThrow(ZodError);
    });
  });

  describe('ContactMessageSchema', () => {
    it('should validate a correct contact message', () => {
      const validMessage = {
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Project Inquiry',
        message: 'I would like to discuss a project opportunity.',
      };
      expect(() => ContactMessageSchema.parse(validMessage)).not.toThrow();
    });

    it('should reject message with invalid email', () => {
      const invalidMessage = {
        name: 'John Doe',
        email: 'invalid-email',
        subject: 'Project Inquiry',
        message: 'I would like to discuss a project opportunity.',
      };
      expect(() => ContactMessageSchema.parse(invalidMessage)).toThrow(ZodError);
    });

    it('should reject message with short subject', () => {
      const invalidMessage = {
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Hi', // < 5 characters
        message: 'I would like to discuss a project opportunity.',
      };
      expect(() => ContactMessageSchema.parse(invalidMessage)).toThrow(ZodError);
    });

    it('should reject message with short content', () => {
      const invalidMessage = {
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Project Inquiry',
        message: 'Hi', // < 10 characters
      };
      expect(() => ContactMessageSchema.parse(invalidMessage)).toThrow(ZodError);
    });
  });

  describe('ProjectSchema', () => {
    it('should validate a correct project object', () => {
      const validProject = {
        title: 'My Awesome Project',
        description: 'This is a detailed description of my awesome project.',
        technologies: ['React', 'TypeScript', 'Node.js'],
        featured: true,
      };
      expect(() => ProjectSchema.parse(validProject)).not.toThrow();
    });

    it('should reject project with missing title', () => {
      const invalidProject = {
        description: 'This is a detailed description.',
      };
      expect(() => ProjectSchema.parse(invalidProject)).toThrow(ZodError);
    });

    it('should reject project with invalid URLs', () => {
      const invalidProject = {
        title: 'My Project',
        description: 'This is a detailed description.',
        liveUrl: 'not-a-url',
      };
      expect(() => ProjectSchema.parse(invalidProject)).toThrow(ZodError);
    });
  });

  describe('ExperienceSchema', () => {
    it('should validate a correct experience object', () => {
      const validExperience = {
        title: 'Senior Software Engineer',
        company: 'Tech Company',
        description: 'Led development of core features.',
        startDate: new Date('2020-01-01'),
        isCurrently: true,
      };
      expect(() => ExperienceSchema.parse(validExperience)).not.toThrow();
    });

    it('should reject experience with invalid startDate', () => {
      const invalidExperience = {
        title: 'Senior Software Engineer',
        company: 'Tech Company',
        description: 'Led development of core features.',
        startDate: 'invalid-date',
      };
      expect(() => ExperienceSchema.parse(invalidExperience)).toThrow(ZodError);
    });
  });

  describe('BlogPostSchema', () => {
    it('should validate a correct blog post', () => {
      const validPost = {
        title: 'My First Blog Post',
        slug: 'my-first-blog-post',
        content: 'This is a detailed blog post about something interesting.',
        published: true,
      };
      expect(() => BlogPostSchema.parse(validPost)).not.toThrow();
    });

    it('should reject blog post with duplicate slug', () => {
      const invalidPost = {
        title: 'My First Blog Post',
        slug: 'my-first-blog-post',
        content: 'Short',
      };
      expect(() => BlogPostSchema.parse(invalidPost)).toThrow(ZodError);
    });
  });
});
