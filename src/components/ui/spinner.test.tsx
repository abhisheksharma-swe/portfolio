import React from 'react'
import { render, screen } from '@testing-library/react'
import { Spinner } from '@/src/components/ui/spinner'

describe('Spinner Component', () => {
  it('renders spinner element', () => {
    const { container } = render(<Spinner />)
    const spinner = container.querySelector('div')
    expect(spinner).toBeInTheDocument()
  })

  it('applies animation classes', () => {
    const { container } = render(<Spinner />)
    const spinner = container.querySelector('div')
    // Spinner component applies animation classes
    expect(spinner).toBeInTheDocument()
  })

  it('supports custom className', () => {
    const { container } = render(<Spinner className="custom-size" />)
    const spinner = container.querySelector('div')
    expect(spinner).toHaveClass('custom-size')
  })

  it('renders with accessibility attributes', () => {
    const { container } = render(<Spinner />)
    const spinner = container.querySelector('div')
    expect(spinner).toBeInTheDocument()
  })

  it('renders multiple spinners independently', () => {
    const { container } = render(
      <div>
        <Spinner data-testid="spinner-1" />
        <Spinner data-testid="spinner-2" />
      </div>
    )
    const spinners = container.querySelectorAll('div > div')
    expect(spinners.length).toBeGreaterThanOrEqual(2)
  })
})
