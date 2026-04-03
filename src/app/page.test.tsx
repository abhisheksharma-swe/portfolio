import React from 'react'
import { render } from '@testing-library/react'
import Home from '@/src/app/page'

// Mock all section components
jest.mock('@/src/components/sections/hero', () => ({
  HeroSection: () => <div data-testid="hero-section">Hero Section</div>,
}))

jest.mock('@/src/components/sections/about', () => ({
  AboutSection: () => <div data-testid="about-section">About Section</div>,
}))

jest.mock('@/src/components/sections/services', () => ({
  ServicesSection: () => <div data-testid="services-section">Services Section</div>,
}))

jest.mock('@/src/components/sections/experience', () => ({
  ExperienceSection: () => <div data-testid="experience-section">Experience Section</div>,
}))

jest.mock('@/src/components/sections/projects', () => ({
  ProjectsSection: () => <div data-testid="projects-section">Projects Section</div>,
}))

jest.mock('@/src/components/sections/contact', () => ({
  ContactSection: () => <div data-testid="contact-section">Contact Section</div>,
}))

describe('Home Page', () => {
  it('renders main page container', () => {
    const { container } = render(<Home />)
    const mainDiv = container.querySelector('.w-full')
    expect(mainDiv).toBeInTheDocument()
  })

  it('renders all sections', () => {
    const { getByTestId } = render(<Home />)
    expect(getByTestId('hero-section')).toBeInTheDocument()
    expect(getByTestId('about-section')).toBeInTheDocument()
    expect(getByTestId('services-section')).toBeInTheDocument()
    expect(getByTestId('experience-section')).toBeInTheDocument()
    expect(getByTestId('projects-section')).toBeInTheDocument()
    expect(getByTestId('contact-section')).toBeInTheDocument()
  })

  it('renders sections in correct order', () => {
    const { getByTestId } = render(<Home />)
    const hero = getByTestId('hero-section')
    const about = getByTestId('about-section')
    const services = getByTestId('services-section')
    const experience = getByTestId('experience-section')
    const projects = getByTestId('projects-section')
    const contact = getByTestId('contact-section')

    const sections = [hero, about, services, experience, projects, contact]
    for (let i = 0; i < sections.length - 1; i++) {
      expect(sections[i].compareDocumentPosition(sections[i + 1])).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING
      )
    }
  })

  it('maintains full width layout', () => {
    const { container } = render(<Home />)
    const mainDiv = container.querySelector('.w-full')
    expect(mainDiv).toHaveClass('w-full')
  })
})
