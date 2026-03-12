# Angular Unit Testing Requirements

## ALWAYS Use Spectator

- Use `@ngneat/spectator` for ALL test setup and interactions
- NEVER use TestBed directly
- Use `createComponentFactory` to create the spectator factory
- Use spectator methods: `setInput()`, `query()`, `detectChanges()`, `click()`

## Test via DOM Interactions

- Set inputs using `spectator.setInput()`, then verify DOM output
- Trigger actions using `spectator.click()` or DOM events
- For EventEmitter outputs: Use `jest.spyOn(spectator.component.eventName, 'emit')` to verify emission. This tests the direct behavior of the component's output mechanism.

## Angular Signal Inputs

When testing components with signal-based `@Input()`:

- DO NOT access `componentInstance.propertyName` directly on child components
- Use Spectator's query methods or test via DOM elements
- Signals expose functions, not direct values

Example:

```typescript
// WRONG - Accessing signal input directly
const chipElement = spectator.query(ChipComponent);
expect(chipElement.componentInstance.text).toBe('value'); // FAILS

// CORRECT - Test via DOM
spectator.setInput('status', 'ToReview');
expect(spectator.query('.chip')).toContainText('To Review');
```

## Test Structure

### DOM Element Declaration and Querying

```typescript
describe('ComponentName', () => {
    let spectator: Spectator<ComponentName>;
    // Declare ALL elements at the top
    let titleElement: HTMLElement;
    let conditionalChip: HTMLElement; // Declared here even though queried later

    const createComponent = createComponentFactory({
        component: ComponentName,
        declarations: [MockComponent(ChildComponent)],
    });

    beforeEach(() => {
        spectator = createComponent();
        titleElement = spectator.query('h1'); // Always present
    });

    describe('when condition is met', () => {
        beforeEach(() => {
            spectator.setInput('showChip', true);
            spectator.detectChanges();
            conditionalChip = spectator.query('.chip'); // Query here, declared at top
        });

        it('should display chip text', () => {
            expect(conditionalChip).toContainText('Expected Text');
        });
    });
});
```

## Solitary Unit Tests - CRITICAL

- NEVER import real child components - they must be mocked or excluded entirely
- For standalone components: DO NOT add child components to `imports` array
- For non-standalone: Mock ALL child components using `MockComponent()` from `@ngneat/spectator`
- Mock ALL services used by the component
- If encountering errors about unknown elements, use `MockComponent()` in `declarations`, NOT real imports
- Only test the component in isolation

Example for non-standalone:

```typescript
const createComponent = createComponentFactory({
    component: ParentComponent,
    declarations: [MockComponent(ChipComponent)],
    mocks: [DataService],
});
```

Example for standalone:

```typescript
const createComponent = createComponentFactory({
    component: StandaloneComponent,
    // Do NOT import child components
    mocks: [DataService],
});
```

## Mocking and Spying

### EventEmitter Testing

Use `jest.spyOn()` to verify event emissions. This directly tests the component's output behavior:

```typescript
it('should emit clicked event on button click', () => {
    const spy = jest.spyOn(spectator.component.clicked, 'emit');
    spectator.click(button);
    expect(spy).toHaveBeenCalledWith(expectedValue);
});
```

### Service Mocking

**ONLY mock services if the component actually uses them:**

- Use `mocks: [ServiceName]` in `createComponentFactory` to auto-mock services
- Access mocked services with `spectator.inject(ServiceName)`
- Use jest-mock-extended and jest-when ONLY when you need advanced mocking (e.g., conditional returns)
- DO NOT add service mocks if the component doesn't use any services

```typescript
// Component uses DataService
const createComponent = createComponentFactory({
    component: MyComponent,
    mocks: [DataService],
});

// In test
const service = spectator.inject(DataService);
service.getData.mockReturnValue(mockData);
```

## Angular Testing Checklist

Before completing:

1. ✓ Using Spectator (not TestBed)
2. ✓ ALL DOM elements declared at top of describe block; NEVER declare elements inside nested describe blocks
3. ✓ Always-present elements queried in main beforeEach, conditional elements queried in nested beforeEach only
4. ✓ Testing actual content users see (text, values), not just element existence
5. ✓ Testing meaningful behaviors, not implementation details (NEVER test CSS classes separately)
6. ✓ Testing via DOM interactions (setInput, click, query)
7. ✓ EventEmitters tested with jest.spyOn when needed
8. ✓ Services mocked ONLY if component uses them
9. ✓ One expect per test
10. ✓ No tests of component properties or internal state
11. ✓ NO real child components imported (use MockComponent or omit from imports)
12. ✓ Linting executed and passing
13. ✓ Tests executed and ALL passing
14. ✓ Signal inputs tested via DOM, not componentInstance

## Example Test File

```typescript
import { Spectator, createComponentFactory, MockComponent } from '@ngneat/spectator';
import { ParentComponent } from './parent.component';
import { ChipComponent } from '../chip/chip.component';

describe('ParentComponent', () => {
    let spectator: Spectator<ParentComponent>;
    // ALL elements declared at top
    let titleElement: HTMLElement;
    let submitButton: HTMLButtonElement;
    let statusChip: HTMLElement; // Declared here, queried in nested describe

    const createComponent = createComponentFactory({
        component: ParentComponent,
        declarations: [MockComponent(ChipComponent)],
    });

    beforeEach(() => {
        spectator = createComponent();
        titleElement = spectator.query('h1');
        submitButton = spectator.query('.submit-btn');
    });

    describe('when status is active', () => {
        beforeEach(() => {
            spectator.setInput('status', 'active');
            spectator.detectChanges();
            statusChip = spectator.query('.status-chip'); // Query here, declared at top
        });

        it('should display Active in the title', () => {
            expect(titleElement).toContainText('Active');
        });

        it('should display Active in the status chip', () => {
            expect(statusChip).toContainText('Active');
        });

        it('should enable the submit button', () => {
            expect(submitButton).not.toBeDisabled();
        });
    });

    describe('submit button click', () => {
        it('should emit submit event with expected value', () => {
            const spy = jest.spyOn(spectator.component.submit, 'emit');
            spectator.click(submitButton);
            expect(spy).toHaveBeenCalledWith('expected-value');
        });
    });
});
```
