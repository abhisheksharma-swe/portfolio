import React from 'react'
import { render, screen } from '@testing-library/react'
import { Card } from '@/src/components/ui/card'

describe('Card Component', () => {
  it('renders card with children', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(<Card className="custom-class">Content</Card>)
    const card = container.firstChild
    expect(card).toHaveClass('custom-class')
  })

  it('renders multiple children', () => {
    render(
      <Card>
        <h1>Title</h1>
        <p>Description</p>
      </Card>
    )
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
  })

  it('renders as semantic div element', () => {
    const { container } = render(<Card>Content</Card>)
    const card = container.querySelector('div')
    expect(card).toBeInTheDocument()
  })

  it('supports data attributes', () => {
    const { container } = render(<Card data-testid="test-card">Content</Card>)
    const card = screen.getByTestId('test-card')
    expect(card).toBeInTheDocument()
  })
})
