import React from 'react'
import { render } from '@testing-library/react'
import { Skeleton } from '@/src/components/ui/skeleton'

describe('Skeleton Component', () => {
  it('renders skeleton element', () => {
    const { container } = render(<Skeleton />)
    const skeleton = container.querySelector('div')
    expect(skeleton).toBeInTheDocument()
  })

  it('applies loading animation classes', () => {
    const { container } = render(<Skeleton />)
    const skeleton = container.querySelector('div')
    const classNameStr = skeleton?.className || ''
    expect(
      classNameStr.includes('animate') ||
        classNameStr.includes('skeleton') ||
        classNameStr.includes('shimmer') ||
        classNameStr.includes('bg-')
    ).toBe(true)
  })

  it('supports custom className', () => {
    const { container } = render(<Skeleton className="w-32 h-4" />)
    const skeleton = container.querySelector('div')
    expect(skeleton).toHaveClass('w-32', 'h-4')
  })

  it('renders multiple skeletons', () => {
    const { container } = render(
      <div>
        <Skeleton className="mb-4" />
        <Skeleton className="mb-4" />
        <Skeleton />
      </div>
    )
    const skeletons = container.querySelectorAll('div > div')
    expect(skeletons.length).toBeGreaterThanOrEqual(3)
  })

  it('creates loading placeholder layout', () => {
    const { container } = render(
      <div>
        <Skeleton className="h-12 w-12 rounded-full mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    )
    const skeletons = container.querySelectorAll('div > div')
    expect(skeletons.length).toBeGreaterThanOrEqual(3)
  })
})
