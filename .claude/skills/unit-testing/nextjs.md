# Next.js Unit Testing Requirements

## ALWAYS Use React Testing Library with userEvent

- Use `@testing-library/react` for ALL test setup and interactions
- Use `@testing-library/user-event` for user interactions (NOT `fireEvent`)
- ALWAYS use `userEvent.setup()` pattern before simulating events
- Use Jest as test runner
- Use screen queries: `getByRole()`, `getByText()`, `findByRole()`, etc.

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
```

## Test via DOM Interactions

- Use `userEvent` methods: `click()`, `type()`, `hover()`, etc.
- ALWAYS `await` userEvent methods - they return promises
- DO NOT wrap `userEvent` calls in `act()` - they handle this internally
- Use `findBy*` queries for elements that appear asynchronously
- Use `waitFor` only when waiting for non-element conditions (state updates, side effects)

```typescript
// CORRECT - await userEvent methods directly
const user = userEvent.setup();
await user.click(screen.getByRole('button'));

// WRONG - do not wrap in act()
await act(async () => {
    await userEvent.click(button); // Unnecessary act() wrapper
});
```

## Mocking Next.js Navigation

When testing components that use `next/navigation` hooks, mock the entire module:

```typescript
const mockPush = jest.fn();
const mockReplace = jest.fn();

jest.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush,
        replace: mockReplace,
        refresh: jest.fn(),
        back: jest.fn(),
        forward: jest.fn(),
    }),
    usePathname: () => '/current-path',
    useSearchParams: () => new URLSearchParams(''),
    useParams: () => ({}),
}));
```

For dynamic pathname values per test:

```typescript
const mockUsePathname = jest.fn();

jest.mock('next/navigation', () => ({
    usePathname: () => mockUsePathname(),
}));

describe('when on home page', () => {
    beforeEach(() => {
        mockUsePathname.mockReturnValue('/home');
    });

    it('should highlight home link', () => {
        // test implementation
    });
});
```

## Mocking Next.js Image

Mock `next/image` to avoid optimization warnings in tests:

```typescript
jest.mock('next/image', () => ({
    __esModule: true,
    default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
        // eslint-disable-next-line @next/next/no-img-element
        return <img {...props} alt={props.alt} />;
    },
}));
```

## Test Structure

### Element Querying and Setup

```typescript
describe('ComponentName', () => {
    const user = userEvent.setup();

    const renderComponent = (props = {}) => {
        return render(<ComponentName {...props} />);
    };

    describe('when form is submitted', () => {
        it('should call onSubmit with form data', async () => {
            const onSubmit = jest.fn();
            renderComponent({ onSubmit });

            await user.type(screen.getByLabelText(/email/i), 'test@example.com');
            await user.click(screen.getByRole('button', { name: /submit/i }));

            expect(onSubmit).toHaveBeenCalledWith({ email: 'test@example.com' });
        });
    });
});
```

## Solitary Unit Tests - CRITICAL

- NEVER import real child components that have complex dependencies - mock them
- Mock ALL external hooks and services used by the component
- For components with context dependencies, wrap in test providers
- Only test the component in isolation

```typescript
// Mock child components with complex dependencies
jest.mock('../ChildComponent', () => ({
    ChildComponent: ({ text }: { text: string }) => <div data-testid="child">{text}</div>,
}));

// Mock custom hooks
jest.mock('@/hooks/useAuth', () => ({
    useAuth: () => ({
        user: { id: '1', name: 'Test User' },
        isAuthenticated: true,
    }),
}));
```

## Client vs Server Components

### Client Components ('use client')

- Test normally with React Testing Library
- All interactive components should be Client Components
- Mock Next.js client hooks (`useRouter`, `usePathname`, etc.)

### Server Components (async components)

- Async Server Components are NOT fully supported for unit testing
- Use End-to-End testing (Playwright) for async Server Components
- For synchronous server components, test as regular components

```typescript
// Client Component - test with RTL
'use client';
export function Counter() {
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}

// Test
it('should increment count on click', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('button')).toHaveTextContent('1');
});
```

## Mocking and Spying

### Callback/Event Testing

Use `jest.fn()` to verify callbacks are called with expected values:

```typescript
it('should call onChange with selected value', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<Select options={options} onChange={onChange} />);

    await user.click(screen.getByRole('combobox'));
    await user.click(screen.getByRole('option', { name: /option 1/i }));

    expect(onChange).toHaveBeenCalledWith('option-1');
});
```

### API/Fetch Mocking

Mock fetch or use MSW for API calls:

```typescript
// Simple fetch mock
global.fetch = jest.fn(() =>
    Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ data: 'test' }),
    }),
) as jest.Mock;

// With MSW (recommended for complex scenarios)
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
    http.get('/api/users', () => {
        return HttpResponse.json([{ id: 1, name: 'Test' }]);
    }),
);
```

## Query Priority

Follow Testing Library's query priority for accessible tests:

1. `getByRole` - most preferred (accessible to everyone)
2. `getByLabelText` - for form fields
3. `getByPlaceholderText` - if label not available
4. `getByText` - for non-interactive elements
5. `getByTestId` - last resort only

```typescript
// PREFERRED - uses accessible role
screen.getByRole('button', { name: /submit/i });

// AVOID - relies on test-specific attribute
screen.getByTestId('submit-button');
```

## Next.js Testing Checklist

Before completing:

1. ✓ Using React Testing Library (not Enzyme)
2. ✓ Using `userEvent.setup()` pattern for interactions
3. ✓ All `userEvent` calls are awaited
4. ✓ NOT wrapping `userEvent` in `act()` unnecessarily
5. ✓ Using `findBy*` for async elements, `getBy*` for sync
6. ✓ Testing actual content users see (text, values), not just element existence
7. ✓ Testing meaningful behaviors, not implementation details
8. ✓ Callbacks tested with `jest.fn()` when needed
9. ✓ One expect per test
10. ✓ No tests of component state or internal methods
11. ✓ Next.js navigation hooks mocked (`useRouter`, `usePathname`, etc.)
12. ✓ `next/image` mocked if component uses it
13. ✓ Child components with complex dependencies mocked
14. ✓ Query priority followed (prefer `getByRole`)
15. ✓ Linting executed and passing
16. ✓ Tests executed and ALL passing

## Example Test File

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UserProfile } from './UserProfile';

const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush,
        replace: jest.fn(),
    }),
    usePathname: () => '/profile',
}));

jest.mock('next/image', () => ({
    __esModule: true,
    default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
        <img {...props} alt={props.alt} />
    ),
}));

describe('UserProfile', () => {
    const user = userEvent.setup();
    // ALL mock functions declared at top
    let onLogout: jest.Mock;

    const defaultProps = {
        user: { id: '1', name: 'John Doe', email: 'john@example.com' },
    };

    beforeEach(() => {
        jest.clearAllMocks();
        onLogout = jest.fn();
    });

    const renderComponent = (props = {}) => {
        return render(<UserProfile {...defaultProps} {...props} onLogout={onLogout} />);
    };

    describe('when user is displayed', () => {
        it('should display the user name', () => {
            renderComponent();

            expect(screen.getByRole('heading')).toHaveTextContent('John Doe');
        });

        it('should display the user email', () => {
            renderComponent();

            expect(screen.getByText('john@example.com')).toBeInTheDocument();
        });
    });

    describe('logout button', () => {
        it('should call onLogout when clicked', async () => {
            renderComponent();

            await user.click(screen.getByRole('button', { name: /logout/i }));

            expect(onLogout).toHaveBeenCalledTimes(1);
        });

        it('should navigate to home after logout', async () => {
            renderComponent();

            await user.click(screen.getByRole('button', { name: /logout/i }));

            expect(mockPush).toHaveBeenCalledWith('/');
        });
    });

    describe('edit profile link', () => {
        it('should navigate to edit page when clicked', async () => {
            renderComponent();

            await user.click(screen.getByRole('link', { name: /edit profile/i }));

            expect(mockPush).toHaveBeenCalledWith('/profile/edit');
        });
    });
});
```
