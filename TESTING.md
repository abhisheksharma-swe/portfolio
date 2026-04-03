# Testing Guide & Strategy

## Overview

This document outlines the comprehensive testing strategy for the Abhishek Portfolio project. The testing framework uses:

- **Jest** - JavaScript testing framework
- **React Testing Library** - Component testing utilities
- **ts-jest** - TypeScript support for Jest

## Test Coverage

### 1. Unit Tests

#### UI Components (`src/components/ui/`)
- ✅ `button.test.tsx` - Button component with variants, states, and events
- ✅ `card.test.tsx` - Card layout component
- ✅ `input.test.tsx` - Text input with all input types
- ✅ `textarea.test.tsx` - Textarea with multiline support
- ✅ `spinner.test.tsx` - Loading spinner animation
- ✅ `skeleton.test.tsx` - Skeleton loading placeholders
- ✅ `badge.test.tsx` - Badge component with variants

**Coverage Target:** 100%

#### Empty States & Loading (`src/components/`)
- ✅ `empty-states.test.tsx` - All empty state components
  - EmptySkills
  - EmptyProjects
  - EmptyExperience
  - EmptyBlog
  - EmptyAbout

**Coverage Target:** 95%+

### 2. Integration Tests

#### Page Tests (`src/app/`)
- ✅ `page.test.tsx` - Home page with all sections
- ✅ `admin/skills/page.test.tsx` - Skills admin page with CRUD
- ✅ `admin/admin.common.test.tsx` - Common admin functionality
- ✅ `auth/auth.test.tsx` - Authentication flow tests

**Coverage Target:** 85%+

#### API Route Tests (`src/app/api/`)
- ✅ `api.common.test.tsx` - API endpoint patterns
  - GET operations
  - POST operations
  - PUT operations
  - DELETE operations
  - Error handling

**Coverage Target:** 80%+

### 3. E2E Test Scenarios

#### Admin Dashboard
- [ ] User login via GitHub OAuth
- [ ] Navigate to skills page
- [ ] Add new skill
- [ ] Edit existing skill
- [ ] Delete skill with confirmation
- [ ] Navigate back to dashboard

#### Portfolio Pages
- [ ] Load home page with all sections
- [ ] Verify section rendering order
- [ ] Test responsive layout
- [ ] Verify external links work

#### Form Handling
- [ ] Submit contact form
- [ ] Validate form inputs
- [ ] Display validation errors
- [ ] Success/error messages

## Running Tests

### Development
```bash
# Run all tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm run test -- --testPathPattern=button

# Run tests with UI components only
npm run test -- --testPathPattern=components/ui
```

### Coverage Reports
```bash
# Generate coverage report
npm run test:coverage

# View detailed coverage
npm run test:coverage -- --verbose
```

### CI/CD
```bash
# Run tests with CI settings
npm run test:ci
```

## Test Structure

### File Organization
```
src/
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── button.test.tsx
│   │   ├── card.tsx
│   │   ├── card.test.tsx
│   │   └── ...
│   ├── empty-states.tsx
│   ├── empty-states.test.tsx
│   └── ...
├── app/
│   ├── page.tsx
│   ├── page.test.tsx
│   ├── admin/
│   │   ├── skills/
│   │   │   ├── page.tsx
│   │   │   └── page.test.tsx
│   │   └── admin.common.test.tsx
│   └── api/
│       ├── skills/
│       │   ├── route.ts
│       │   └── route.test.ts
│       └── api.common.test.tsx
└── ...
```

## Best Practices

### 1. Test Naming
- Use descriptive test names: `it('should render button with text')`
- Use `describe` blocks for grouping: `describe('Button Component', () => {})`
- Test behavior, not implementation

### 2. Mocking
- Mock external dependencies (API, next-auth, next/navigation)
- Use `jest.mock()` for module-level mocks
- Mock at the top of test files for clarity

### 3. Assertions
- Always include meaningful assertions
- Test user interactions, not internal state
- Use semantic queries: `getByRole`, `getByText`, `getByPlaceholderText`

### 4. Async Operations
- Use `waitFor` for async state updates
- Use `userEvent` instead of `fireEvent` for user interactions
- Always await async operations

### 5. Component Testing
```typescript
// ✅ Good - Test behavior
it('renders button with text', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByRole('button')).toHaveTextContent('Click me')
})

// ❌ Bad - Testing implementation details
it('has correct className', () => {
  const { container } = render(<Button>Click me</Button>)
  expect(container.firstChild).toHaveClass('btn-primary')
})
```

## Coverage Thresholds

Current configuration in `jest.config.ts`:
```typescript
coverageThreshold: {
  global: {
    branches: 70,
    functions: 70,
    lines: 70,
    statements: 70,
  },
}
```

### Gradual Improvement Plan
- Phase 1 (Current): 70% coverage
- Phase 2 (Month 1): 80% coverage
- Phase 3 (Month 2): 85% coverage
- Phase 4 (Long-term): 90%+ coverage

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:ci
```

### Pre-commit Hook
```bash
#!/bin/sh
npm run test -- --changedSince=origin/main
```

## Debugging Tests

### Debug Mode
```bash
# Run tests with debugging
node --inspect-brk node_modules/.bin/jest --runInBand
```

### Verbose Output
```bash
npm run test -- --verbose
```

### Single Test
```bash
npm run test -- --testNamePattern="should render button"
```

## Common Issues & Solutions

### 1. "Cannot find module" errors
- **Solution:** Check module aliases in `jest.config.ts`
- Ensure `moduleNameMapper` matches `tsconfig.json`

### 2. "Act" warnings in console
- **Solution:** Wrap state updates in `act()`
- Use `waitFor` for async state changes

### 3. Timeout errors
- **Solution:** Increase timeout: `jest.setTimeout(10000)`
- Check for infinite loops or missing async/await

### 4. Mock not working
- **Solution:** Ensure mock is defined before test
- Check import path matches mock path exactly
- Use `jest.clearAllMocks()` between tests

## Testing Checklist

Before committing code:
- [ ] All new components have test files
- [ ] Test coverage meets threshold
- [ ] Tests run locally without errors
- [ ] Mocks are properly isolated
- [ ] No console errors or warnings
- [ ] Async operations properly handled

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Next.js Testing](https://nextjs.org/docs/testing)

## Next Steps

1. Set up E2E testing with Playwright or Cypress
2. Add visual regression testing
3. Implement performance testing
4. Add accessibility testing (axe-core)
5. Set up CI/CD pipeline with automated testing
