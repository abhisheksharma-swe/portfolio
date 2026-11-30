import React from 'react'
import { render, screen } from '@testing-library/react'
import {
  EmptySkills,
  EmptyProjects,
  EmptyExperience,
  EmptyBlog,
  EmptyAbout,
} from '@/src/components/empty-states'

describe('Empty States Components', () => {
  describe('EmptySkills', () => {
    it('renders empty skills message', () => {
      render(<EmptySkills />)
      expect(screen.getByText(/no skills/i)).toBeInTheDocument()
    })

    it('displays helpful description', () => {
      render(<EmptySkills />)
      expect(screen.getByText(/add your skills/i)).toBeInTheDocument()
    })
  })

  describe('EmptyProjects', () => {
    it('renders empty projects message', () => {
      render(<EmptyProjects />)
      expect(screen.getByText(/no projects/i)).toBeInTheDocument()
    })

    it('displays helpful description', () => {
      render(<EmptyProjects />)
      expect(screen.getByText(/start by adding/i)).toBeInTheDocument()
    })
  })

  describe('EmptyExperience', () => {
    it('renders empty experience message', () => {
      render(<EmptyExperience />)
      expect(screen.getByText(/no experience/i)).toBeInTheDocument()
    })

    it('displays helpful description', () => {
      render(<EmptyExperience />)
      expect(screen.getByText(/add your work history/i)).toBeInTheDocument()
    })
  })

  describe('EmptyBlog', () => {
    it('renders empty blog message', () => {
      render(<EmptyBlog />)
      expect(screen.getByText(/no blog posts/i)).toBeInTheDocument()
    })

    it('displays helpful description', () => {
      render(<EmptyBlog />)
      expect(
        screen.getByText(/start sharing your thoughts and expertise through blog posts/i)
      ).toBeInTheDocument()
    })
  })

  describe('EmptyAbout', () => {
    it('renders empty about message', () => {
      render(<EmptyAbout />)
      expect(screen.getByText(/add your title/i)).toBeInTheDocument()
    })
  })
})
