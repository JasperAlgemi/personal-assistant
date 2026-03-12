---
name: unit-testing
description: This skill is required for any unit test you write. It describes what should be unit tested, how tests should be structured, and which libraries to use. ALWAYS use this skill and follow its content when writing unit tests.
---

# Unit Testing Requirements

This document contains generic unit testing guidelines applicable to frontend projects. For framework-specific guidance, see:

- [Angular Unit Testing](./angular.md)
- [Next.js Unit Testing](./nextjs.md)

## Core Principles

### 1. Test Meaningful Behaviors, Not Implementation Details

- Test ONLY what users see and interact with (DOM elements, emitted events)
- Verify actual content users see (text, values) not just element existence
- DO NOT test CSS classes, ARIA attributes, or other styling/markup details
- NEVER create separate tests just to verify CSS classes are present
- Avoid overly granular tests that test the same behavior multiple times
- Group related behaviors into single meaningful tests
- Example: Test "displays 'Active' in chip" (verifies text) instead of "chip element exists" or "has active-chip class"

### 2. Test via DOM Interactions

- Set inputs, then verify DOM output
- Trigger actions using click events or other DOM events
- DO NOT test component properties, getters, or internal state directly
- For event/output testing: verify the emission was triggered with expected values

### 3. One Expect Per Test

- Each test must contain EXACTLY one `expect()` statement
- Split tests with multiple assertions into separate test cases
- Each test should verify one specific behavior

### 4. Always Run Linting and Tests

- Run linting AFTER creating tests to verify code style compliance
- Execute tests and fix ALL failing tests before completion
- Verify test count matches expectations

### 5. Solitary Unit Tests

- NEVER import real child components - they must be mocked or excluded entirely
- Mock ALL dependencies used by the component
- Only test the component in isolation

## Test Structure

### DOM Element Declaration and Querying

**CRITICAL: ALL element variables MUST be declared at the top of the describe block, regardless of where they are queried.**

Pattern:

1. Declare ALL element variables at the top (both always-present and conditional)
2. Query always-present elements in the main `beforeEach`
3. Query conditional elements in nested describe block's `beforeEach` where they exist
4. NEVER declare element variables inside nested describe blocks

### Grouping Tests

Use nested `describe` blocks to group tests by feature and condition:

```typescript
describe('ComponentName', () => {
    describe('when user is logged in', () => {
        describe('submit button', () => {
            it('should be enabled', () => {
                expect(submitButton).not.toBeDisabled();
            });
        });
    });
});
```

## Testing Checklist

Before completing:

1. ✓ ALL DOM elements declared at top of describe block; NEVER declare elements inside nested describe blocks
2. ✓ Always-present elements queried in main beforeEach, conditional elements queried in nested beforeEach only
3. ✓ Testing actual content users see (text, values), not just element existence
4. ✓ Testing meaningful behaviors, not implementation details (NEVER test CSS classes separately)
5. ✓ Testing via DOM interactions
6. ✓ One expect per test
7. ✓ No tests of component properties or internal state
8. ✓ NO real child components imported (mock or omit)
9. ✓ Linting executed and passing
10. ✓ Tests executed and ALL passing
