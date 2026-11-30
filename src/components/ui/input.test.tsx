import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from '@/src/components/ui/input'

describe('Input Component', () => {
  it('renders input element', () => {
    render(<Input />)
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
  })

  it('handles text input', async () => {
    const user = userEvent.setup()
    render(<Input />)
    const input = screen.getByRole('textbox') as HTMLInputElement
    
    await user.type(input, 'test')
    expect(input.value).toBe('test')
  })

  it('renders with placeholder', () => {
    render(<Input placeholder="Enter text" />)
    const input = screen.getByPlaceholderText('Enter text')
    expect(input).toBeInTheDocument()
  })

  it('handles value prop changes', () => {
    const { rerender } = render(<Input value="initial" readOnly />)
    let input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('initial')

    rerender(<Input value="updated" readOnly />)
    input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('updated')
  })

  it('handles onChange event', async () => {
    const handleChange = jest.fn()
    const user = userEvent.setup()
    render(<Input onChange={handleChange} />)
    const input = screen.getByRole('textbox')
    
    await user.type(input, 'a')
    expect(handleChange).toHaveBeenCalled()
  })

  it('renders different input types', () => {
    const { rerender, container } = render(<Input type="email" />)
    let input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.type).toBe('email')

    rerender(<Input type="password" />)
    input = container.querySelector('input') as HTMLInputElement
    expect(input.type).toBe('password')

    rerender(<Input type="number" />)
    input = screen.getByRole('spinbutton') as HTMLInputElement
    expect(input.type).toBe('number')
  })

  it('supports disabled state', () => {
    render(<Input disabled />)
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
  })

  it('supports readonly state', () => {
    render(<Input readOnly value="readonly" />)
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.readOnly).toBe(true)
  })

  it('applies custom className', () => {
    render(<Input className="custom-class" />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('custom-class')
  })
})
