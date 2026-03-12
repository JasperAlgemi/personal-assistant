# Feature Specification Structure

This document defines the exact structure and format for feature.md files created and maintained by the feature-architect skill.

## Feature File Location and Naming

-   **Location**: `./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/feature.md`
-   **Feature ID**: Four-digit auto-incremented numbers (e.g., 0001, 0002)
-   **Feature Name**: kebab-case (e.g., shopping-cart, user-authentication)

Example: `./aid/ecommerce-platform/0042-payment-gateway/feature.md`

## Feature Description Template

Every feature.md must follow this exact structure:

### 1. Feature Name

A clear, concise title that captures the essence of the feature. This becomes the main heading of the file.

### 2. Reason for the Feature

A focused explanation (maximum a few sentences) containing:

-   **Who**: The stakeholder requesting this feature (e.g., "End users", "Marketing team", "System administrators")
-   **What**: What they want to be able to do (the capability being requested)
-   **Why**: What this feature enables them to achieve (the business value or outcome)

**Format example**: "[Stakeholder] wants to [capability] so that they can [outcome/benefit]."

### 3. Work Breakdown (User Stories)

An ordered list of user stories that represents the complete implementation of the feature. Each user story must follow this format:

```
<NUMBER>. **<USER_STORY_TITLE>** (depends on user story <NUMBERS>) - <DESCRIPTION>
```

**Components:**

-   **NUMBER**: Sequential numbering (1, 2, 3, etc.)
-   **TITLE**: Short, descriptive title capturing the high-level capability
-   **DEPENDENCIES**: (Optional) Only include if the story depends on other stories. Format: "(depends on user story X)" or "(depends on user stories X, Y)"
-   **DESCRIPTION**: 1-3 sentences describing the capability and key aspects. Should provide enough context to understand what will be delivered without listing individual implementation tasks.

**Example:**

```
1. **Order data foundation** - Set up the order database schema and migrate historical order data from the deprecated XYZ application.
2. **User order retrieval** (depends on user story 1) - Enable users to retrieve their order history through a REST API, including filtering and pagination capabilities.
3. **Order history UI** (depends on user story 2) - Create a user-facing interface to view and search through order history, with project-wide theming and responsive design.
```

## User Story Decomposition Principles

When breaking down features into user stories:

1. **Right Level of Abstraction**: User stories should represent meaningful capabilities, not individual tasks. Each story may include multiple technical tasks (database work, API development, UI components, testing, etc.)

2. **Maximize Cohesion**: Each story should represent a single, complete unit of functionality that delivers value.

3. **Minimize Coupling**: Stories should be as independent as possible to enable parallel development.

4. **Logical Sequencing**: Order stories by:

    - Technical dependencies (infrastructure before features)
    - Risk mitigation (de-risk early)
    - Value delivery (deliver value incrementally)

5. **Completeness**: Ensure all aspects of the feature are covered across the set of stories. NO gaps in implementation.

6. **Testability**: Each story should be independently testable as a complete capability.

7. **Size Appropriateness**: Stories should be substantial enough to deliver meaningful value but not so large they can't be completed in a reasonable timeframe.

8. **Strict Scope Adherence**: ONLY include user stories that are explicitly needed to deliver the feature as described in the "Reason for the Feature" section.
    - Do NOT add stories for related but non-essential functionality
    - Do NOT add stories for future enhancements or assumed requirements
    - If uncertain whether a capability is required, ASK the user for clarification
    - The combined set of stories should represent the minimal viable implementation

## Handling Feedback via File Comments

When users provide feedback using `<COMMENT>` tags in feature.md files:

1. **Locate Comments**: Look for `<COMMENT>` tags anywhere in the file
2. **Understand Feedback**: Read and comprehend the feedback within the tags
3. **Implement Changes**: Make the requested modifications to the feature description
4. **Remove Tags**: Delete the `<COMMENT>` tags after addressing feedback
5. **Validate Structure**: Ensure the updated content maintains the required structure

Example comment format:

```
<COMMENT>
The user stories feel too coupled. Can we split the authentication into separate stories?
</COMMENT>
```
