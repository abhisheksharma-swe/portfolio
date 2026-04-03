import '@testing-library/jest-dom'

// Mock next-auth
jest.mock('next-auth/react', () => ({
  useSession: jest.fn(() => ({
    data: null,
    status: 'unauthenticated',
  })),
  SessionProvider: ({ children }: any) => children,
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  redirect: jest.fn(),
}))

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: any) => children
})

// Mock next-themes
jest.mock('next-themes', () => ({
  ThemeProvider: ({ children }: any) => children,
  useTheme: () => ({
    theme: 'light',
    setTheme: jest.fn(),
  }),
}))

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: (props: any) => {
      const { children, ...rest } = props
      return `<div>${children}</div>`
    },
    span: (props: any) => {
      const { children, ...rest } = props
      return `<span>${children}</span>`
    },
    section: (props: any) => {
      const { children, ...rest } = props
      return `<section>${children}</section>`
    },
    button: (props: any) => {
      const { children, ...rest } = props
      return `<button>${children}</button>`
    },
  },
  AnimatePresence: ({ children }: any) => children,
}))

// Suppress console errors in tests
const originalError = console.error
beforeAll(() => {
  console.error = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render')
    ) {
      return
    }
    originalError.call(console, ...args)
  }
})

afterAll(() => {
  console.error = originalError
})
