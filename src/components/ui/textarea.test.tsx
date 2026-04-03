import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Textarea } from '@/src/components/ui/textarea'

describe('Textarea Component', () => {
  it('renders textarea element', () => {
    render(<Textarea />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toBeInTheDocument()
  })

  it('handles text input', async () => {
    const user = userEvent.setup()
    render(<Textarea />)
    const textarea = screen.getByRole('textbox') as HTMLTextAreaElement
    
    await user.type(textarea, 'multiline\ntext')
    expect(textarea.value).toBe('multiline\ntext')
  })

  it('renders with placeholder', () => {
    render(<Textarea placeholder="Enter message" />)
    const textarea = screen.getByPlaceholderText('Enter message')
    expect(textarea).toBeInTheDocument()
  })

  it('handles value prop changes', () => {
    const { rerender } = render(<Textarea value="initial" readOnly />)
    let textarea = screen.getByRole('textbox') as HTMLTextAreaElement
    expect(textarea.value).toBe('initial')

    rerender(<Textarea value="updated" readOnly />)
    textarea = screen.getByRole('textbox') as HTMLTextAreaElement
    expect(textarea.value).toBe('updated')
  })

  it('handles onChange event', async () => {
    const handleChange = jest.fn()
    const user = userEvent.setup()
    render(<Textarea onChange={handleChange} />)
    const textarea = screen.getByRole('textbox')
    
    await user.type(textarea, 'test')
    expect(handleChange).toHaveBeenCalled()
  })

  it('supports disabled state', () => {
    render(<Textarea disabled />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toBeDisabled()
  })

  it('supports readonly state', () => {
    render(<Textarea readOnly value="readonly" />)
    const textarea = screen.getByRole('textbox') as HTMLTextAreaElement
    expect(textarea.readOnly).toBe(true)
  })

  it('applies custom className', () => {
    render(<Textarea className="custom-class" />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveClass('custom-class')
  })

  it('supports rows and cols attributes', () => {
    render(<Textarea rows={10} cols={50} />)
    const textarea = screen.getByRole('textbox') as HTMLTextAreaElement
    expect(textarea.rows).toBe(10)
    expect(textarea.cols).toBe(50)
  })
})
