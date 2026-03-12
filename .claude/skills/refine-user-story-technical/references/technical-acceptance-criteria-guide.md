# Technical Acceptance Criteria Guide

This reference document provides detailed guidance on structuring and writing comprehensive technical acceptance criteria.

## Three-Part Structure

Technical acceptance criteria MUST be organized in the following order to enable efficient review:

### 1. Files and Structure (Quick Overview)

Purpose: Allow reviewers to quickly understand the scope of changes.

Include:

-   List all files to be created or modified (with full paths)
-   New directories if needed
-   Brief one-line description of what changes in each file

**Example**:

```
- Create `src/auth/PasswordValidator.ts` - handles password validation logic
- Modify `src/auth/UserService.ts` - integrate password validation
- Create `src/auth/types.ts` - shared type definitions
```

### 2. High-Level Architecture (Understanding the Approach)

Purpose: Help reviewers understand the overall direction before diving into details.

Include:

-   Overall architectural approach and design pattern (if non-standard or not obvious)
-   How components interact (use diagrams when helpful for complex interactions)
-   Key technical decisions and rationale (focus on "why" this approach over alternatives)
-   Integration points with existing code (only document non-obvious connections)

**Example**:

```
**Architectural Approach**:
Add a dedicated PasswordValidator component as a pure, stateless utility. Unlike other auth components
(which use async operations for database calls), this validator operates synchronously with no external
dependencies for performance.

**Key Decisions & Rationale**:
- **Stateless validator**: No dependencies to maintain sub-10ms validation time (UX requirement)
- **Return errors vs. throwing**: Validation failures are expected user input, not exceptional conditions.
  Return ValidationResult to allow graceful UI feedback without try-catch blocks.
- **Separate from UserService**: Extract validation logic for reuse in password reset and password
  change flows (future stories).

**Integration Point**:
UserService.registerUser() must call validation before password hashing. ValidationResult should be
returned to UserController (not transformed) to maintain error detail for UI.
```

### 3. Detailed Implementation (Deep Dive - Only Non-Obvious Details)

Purpose: Provide the details necessary to implement correctly without leaving ambiguities.

#### Classes and Interfaces

Only document if not self-evident:

-   Class names and their single responsibility (if the purpose isn't obvious)
-   Interface definitions (only create separate interfaces for classes in TypeScript when multiple implementations exist)
-   Method signatures (only if parameters or return types are ambiguous)
-   Public API surface (only if it's not obvious what should be exposed)

#### Implementation Constraints

Only document non-standard requirements:

-   Technology choices (only if not following project conventions)
-   Performance requirements (only if there are specific thresholds)
-   Security considerations (only specific to this feature)
-   Error handling approaches (only if different from project norms)
-   Data validation rules (only specific business rules)

**Example**:

```
#### Specific Validation Rules
The acceptance criteria specify "strong password" but don't define it. Implement:
- Minimum 8 characters
- At least one uppercase, one lowercase, one number, one special character (!@#$%^&*)

**Rationale**: These rules balance security with usability based on NIST guidelines.

#### Critical Constraint
**Must not log passwords or validation failures** - even in error cases. Logging "Password validation failed:
missing uppercase" could leak password hints. Log only "Password validation failed" with no details.

#### Performance Requirement
Validation must complete in <10ms to avoid perceptible UX delay during registration. Pure regex-based
validation (no external calls) ensures this.
```

#### Data Flow and State Management

Only document if complex or non-obvious:

-   How data flows through the system (if the flow is complex)
-   State management approach (only if different from existing patterns)
-   API contracts with other components (only non-obvious contracts)

## Critical Principle: Focus on Non-Obvious Details Only

### What to Document

**DO document**:

-   Non-standard architectural decisions and their rationale
-   Specific integration points that aren't obvious from existing code
-   Constraints that deviate from project norms (performance, security, etc.)
-   Ambiguous requirements that need clarification
-   Trade-offs between multiple valid approaches

**DO NOT document**:

-   Obvious implementation details that follow existing patterns
-   Standard practices (e.g., "use dependency injection" if the project already does this everywhere)
-   Method signatures that are self-evident from the requirement
-   Generic best practices (error handling, logging, etc.) unless there's a specific constraint

### Decision Tree: Should I Document This?

Use this decision tree to determine if a detail should be documented:

1. **Is this information in the user story or acceptance criteria?**

    - If yes → Skip it (don't repeat information)
    - If no → Continue to #2

2. **Can an LLM infer this by scanning the codebase?**

    - Look for existing patterns: Does the project consistently use a particular approach?
    - If yes → Skip it (the implementing AI will discover it)
    - If no → Continue to #3

3. **Would multiple valid approaches exist?**

    - If no → Skip it (there's only one obvious way)
    - If yes → Document the chosen approach with rationale

4. **Does this deviate from standard practices?**
    - If yes → Document it with explanation
    - If no → Skip it

### Examples Applying This Decision Tree

-   "Use async/await" → SKIP (standard practice)
-   "Use async/await even though rest of codebase uses callbacks" → DOCUMENT (deviation with rationale)
-   "Create a UserService class" → SKIP (obvious from requirement)
-   "Create UserService but split read/write operations into separate classes" → DOCUMENT (non-obvious architectural decision)
-   "Handle errors appropriately" → SKIP (too vague and standard)
-   "Don't throw exceptions for validation failures, return Result type instead" → DOCUMENT (specific constraint with rationale)

## Organization Benefits

This three-part structure allows reviewers to:

-   **Quickly scan** the file list to understand scope
-   **Review the architectural approach** and correct direction early
-   **Dive into implementation details** only when needed
-   **Avoid reading** obvious information that wastes review time

## Documentation Format

Prefer clarity and scannability:

-   **Use bullet points** for lists of requirements
-   **Use diagrams** when they clarify architecture, flow, or relationships
    -   Class diagrams for structure
    -   Sequence diagrams for interactions
    -   Flow diagrams for logic
-   **Use code blocks** for interface definitions or examples
-   Keep each criterion atomic and implementable

### When to Use Diagrams

Use diagrams when they clarify complex interactions or architecture. Examples of valuable diagrams:

-   Component interaction flow
-   State machine diagrams for complex logic
-   Sequence diagrams for multi-step interactions
-   Class hierarchy diagrams for inheritance structures

Avoid diagrams for simple, straightforward relationships.

## Common Anti-Patterns to Avoid

1. **Over-Documentation**: Documenting obvious patterns from existing code
2. **Under-Documentation**: Leaving ambiguous technical decisions undocumented
3. **Repetition**: Repeating information from the user story or acceptance criteria
4. **Vagueness**: Using general terms without specifics
5. **Missing Rationale**: Stating decisions without explaining why
6. **Scope Creep**: Documenting implementation details that exceed the story's scope
7. **Wrong Level of Detail**: Too granular (method-by-method implementation) or too high-level (missing critical constraints)
