import React from 'react'
import { render } from '@testing-library/react'
import Home from '@/src/app/page'

// Mock all section components
jest.mock('@/src/components/sections/hero', () => ({
  HeroSection: () => <div data-testid="hero-section" />,
}))
jest.mock('@/src/components/sections/projects', () => ({
  ProjectsSection: () => <div data-testid="projects-section" />,
}))
jest.mock('@/src/components/sections/about', () => ({
  AboutSection: () => <div data-testid="about-section" />,
}))
jest.mock('@/src/components/sections/experience', () => ({
  ExperienceSection: () => <div data-testid="experience-section" />,
}))
jest.mock('@/src/components/sections/skills', () => ({
  SkillsSection: () => <div data-testid="skills-section" />,
}))
jest.mock('@/src/components/sections/education', () => ({
  EducationSection: () => <div data-testid="education-section" />,
}))
jest.mock('@/src/components/sections/certifications', () => ({
  CertificationsSection: () => <div data-testid="certifications-section" />,
}))
jest.mock('@/src/components/sections/contact', () => ({
  ContactSection: () => <div data-testid="contact-section" />,
}))

describe('Home Page', () => {
  it('renders every section on one page, work right after the hero', () => {
    const { container } = render(<Home />)
    const ids = Array.from(container.querySelectorAll('[data-testid]')).map((el) =>
      el.getAttribute('data-testid'),
    )
    expect(ids).toEqual([
      'hero-section',
      'projects-section',
      'about-section',
      'experience-section',
      'skills-section',
      'education-section',
      'certifications-section',
      'contact-section',
    ])
  })
})
