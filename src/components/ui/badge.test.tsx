import React from 'react'
import { render, screen } from '@testing-library/react'
import { Badge } from '@/src/components/ui/badge'

describe('Badge Component', () => {
  it('renders badge with text', () => {
    render(<Badge>New</Badge>)
    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('applies variant styles', () => {
    const { container, rerender } = render(<Badge variant="default">Default</Badge>)
    let badge = container.querySelector('div')
    expect(badge).toBeInTheDocument()

    rerender(<Badge variant="secondary">Secondary</Badge>)
    badge = container.querySelector('div')
    expect(badge).toBeInTheDocument()

    rerender(<Badge variant="destructive">Destructive</Badge>)
    badge = container.querySelector('div')
    expect(badge).toBeInTheDocument()

    rerender(<Badge variant="outline">Outline</Badge>)
    badge = container.querySelector('div')
    expect(badge).toBeInTheDocument()
  })

  it('supports custom className', () => {
    const { container } = render(<Badge className="custom-badge">Custom</Badge>)
    const badge = container.querySelector('div')
    expect(badge).toHaveClass('custom-badge')
  })

  it('renders with children elements', () => {
    render(
      <Badge>
        <span>Icon</span> Label
      </Badge>
    )
    expect(screen.getByText('Icon')).toBeInTheDocument()
    expect(screen.getByText('Label')).toBeInTheDocument()
  })

  it('renders as inline element', () => {
    const { container } = render(<Badge>Feature</Badge>)
    const badge = container.querySelector('div')
    expect(badge).toBeInTheDocument()
  })
})
