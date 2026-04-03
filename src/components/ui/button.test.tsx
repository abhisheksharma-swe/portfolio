import React from 'react'
import { render, screen } from '@testing-library/react'
import { Button } from '@/src/components/ui/button'

describe('Button Component', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeInTheDocument()
  })

  it('renders button with custom className', () => {
    render(<Button className="custom-class">Test</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('custom-class')
  })

  it('handles click events', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    const button = screen.getByRole('button')
    button.click()
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders disabled state', () => {
    render(<Button disabled>Disabled</Button>)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })

  it('renders with children elements', () => {
    render(
      <Button>
        <span>Icon</span> Text
      </Button>
    )
    const button = screen.getByRole('button')
    expect(button).toHaveTextContent('Icon')
    expect(button).toHaveTextContent('Text')
  })

  it('supports all button types', () => {
    const { rerender } = render(<Button type="submit">Submit</Button>)
    let button = screen.getByRole('button')
    expect(button).toHaveAttribute('type', 'submit')

    rerender(<Button type="reset">Reset</Button>)
    button = screen.getByRole('button')
    expect(button).toHaveAttribute('type', 'reset')

    rerender(<Button type="button">Button</Button>)
    button = screen.getByRole('button')
    expect(button).toHaveAttribute('type', 'button')
  })
})
