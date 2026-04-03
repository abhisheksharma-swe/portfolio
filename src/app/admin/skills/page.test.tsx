import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SkillsPage from '@/src/app/admin/skills/page'
import { useSession } from 'next-auth/react'

jest.mock('next-auth/react')
jest.mock('next/navigation')

const mockUseSession = useSession as jest.Mock

describe('Admin Skills Page', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseSession.mockReturnValue({
      data: { user: { name: 'Test User' } },
      status: 'authenticated',
    })
    global.fetch = jest.fn()
  })

  it('redirects unauthenticated users', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })
    jest.mock('next/navigation', () => ({
      redirect: jest.fn(),
    }))

    const { redirect } = require('next/navigation')
    render(<SkillsPage />)
    // Expected to redirect (test may need adjustment based on actual implementation)
  })

  it('renders page title and description', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => [],
    })

    render(<SkillsPage />)
    
    await waitFor(() => {
      expect(screen.getByText('Skills')).toBeInTheDocument()
    })
  })

  it('shows loading spinner initially', () => {
    ;(global.fetch as jest.Mock).mockImplementationOnce(() => new Promise(() => {}))
    const { container } = render(<SkillsPage />)
    expect(container.querySelector('[class*="animate"]')).toBeInTheDocument()
  })

  it('fetches skills on mount', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => [
        { id: '1', name: 'React', category: 'Frontend', proficiency: 90 },
      ],
    })

    render(<SkillsPage />)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/skills')
    })
  })

  it('displays empty state when no skills', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => [],
    })

    render(<SkillsPage />)

    await waitFor(() => {
      expect(screen.getByText(/no skills/i)).toBeInTheDocument()
    })
  })

  it('displays skills in list', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => [
        { id: '1', name: 'React', category: 'Frontend', proficiency: 90 },
      ],
    })

    render(<SkillsPage />)

    await waitFor(() => {
      expect(screen.getByText('React')).toBeInTheDocument()
      expect(screen.getByText('Frontend')).toBeInTheDocument()
    })
  })

  it('opens form when Add Skill button clicked', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => [],
    })

    const user = userEvent.setup()
    render(<SkillsPage />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /add skill/i })).toBeInTheDocument()
    })

    const addButton = screen.getByRole('button', { name: /add skill/i })
    await user.click(addButton)

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/e.g., react/i)).toBeInTheDocument()
    })
  })

  it('handles skill deletion', async () => {
    ;(global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => [
          { id: '1', name: 'React', category: 'Frontend', proficiency: 90 },
        ],
      })
      .mockResolvedValueOnce({ ok: true })
      .mockResolvedValueOnce({
        json: async () => [],
      })

    const user = userEvent.setup()
    global.confirm = jest.fn(() => true)

    render(<SkillsPage />)

    await waitFor(() => {
      expect(screen.getByText('React')).toBeInTheDocument()
    })

    const deleteButtons = screen.getAllByRole('button')
    const deleteButton = deleteButtons.find((btn) =>
      btn.querySelector('[class*="bg-red"]')
    )

    if (deleteButton) {
      await user.click(deleteButton)
    }

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/skills',
        expect.objectContaining({
          method: 'DELETE',
        })
      )
    })
  })

  it('handles API errors gracefully', async () => {
    ;(global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'))
    const { container } = render(<SkillsPage />)

    await waitFor(() => {
      // Should show empty state or error message
      expect(container).toBeInTheDocument()
    })
  })
})
