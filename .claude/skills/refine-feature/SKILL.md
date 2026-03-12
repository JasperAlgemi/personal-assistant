---
name: refine-feature
description: This skill should ALWAYS be used when creating or updating feature files (./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/feature.md), including creating new feature specifications, iterating on existing feature descriptions based on feedback or comments, or refining user story decomposition for better cohesion and reduced coupling. It provides comprehensive workflows for translating business requirements into well-structured, implementable feature specifications organized within a project's aid directory. IMPORTANT: Invoke this skill IMMEDIATELY when a user requests "create a new feature", "add a feature that", or similar requests - do NOT use other agents first for context gathering. The skill handles all context gathering and feature creation as a unified end-to-end workflow.
---

# Feature Architect

## Overview

The feature-architect skill enables you to create and refine feature specifications that serve as blueprints for development teams. It specializes in requirements engineering, user story decomposition, and iterative refinement of feature descriptions within a structured project environment.

To use this skill effectively:

1. Understand when the user is requesting feature creation, iteration, or refinement
2. Reference the project context and existing features to maintain consistency
3. Apply disciplined user story decomposition that balances cohesion, coupling, and completeness
4. Validate all work against the quality checklist before finalizing

## Workflow: Creating and Iterating Features

### Scenario 1: Creating a New Feature

When a user requests a new feature specification:

1. **Read Project Context**: Load `./aid/<PROJECT_NAME>/context.md` to understand the project's scope, architecture, and existing features
2. **Determine Feature ID**: Check existing features in `./aid/<PROJECT_NAME>/` to find the next available four-digit ID (e.g., 0043 if 0042 is the last)
3. **Clarify Requirements**: If needed, ask targeted questions about:
    - Who is the stakeholder requesting this feature?
    - What specific capability do they need?
    - What business value or outcome does this enable?
4. **Name the Feature**: Create a descriptive kebab-case name (e.g., shopping-cart, oauth-integration)
5. **Decompose into User Stories**: Break the feature into meaningful, loosely-coupled user stories using the principles in `references/feature-structure.md`
6. **Create the Feature File**: Write `./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/feature.md` following the exact structure specified in the references
7. **Validate Quality**: Use `references/quality-checklist.md` to ensure completeness and correctness
8. **Present for Review**: Share the completed feature specification with the user

**Key principle**: Strictly adhere to the scope defined in the "Reason for the Feature" section. Do NOT add stories for assumed, inferred, or future requirements. Ask for clarification rather than expanding scope.

### Scenario 2: Iterating on Existing Features

When a user provides feedback on an existing feature or adds comments to a feature.md file:

1. **Read the Feature File**: Load the existing `./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/feature.md`
2. **Identify Feedback**: Look for:
    - Explicit feedback in chat messages
    - `<COMMENT>` tags within the feature.md file
3. **Understand the Request**: Clarify what changes are needed and why
4. **Implement Changes**: Update the feature specification while maintaining structure
5. **Remove Comment Tags**: Delete any `<COMMENT>` tags after addressing the feedback
6. **Validate Quality**: Use `references/quality-checklist.md` to verify the changes maintain quality
7. **Present Updated Version**: Share the refined specification with the user

### Scenario 3: Refining User Story Structure

When a user indicates existing user stories need better decomposition or restructuring:

1. **Read the Current Feature**: Load the existing feature.md
2. **Analyze Story Coupling**: Examine how tightly coupled the current stories are
3. **Propose Restructuring**: Consider how to improve:
    - Cohesion within stories (combining overly-split functionality)
    - Coupling between stories (separating tightly-bound functionality)
    - Logical ordering and dependency flow
4. **Implement Improvements**: Restructure user stories to maximize cohesion and minimize coupling
5. **Validate**: Ensure the restructured stories still provide complete coverage of the feature
6. **Present for Review**: Share the improved story structure with reasoning

## Core Principles

**Scope Discipline**: Only include user stories explicitly needed for the stated feature. When in doubt, ask the user rather than assuming what should be included.

**Minimal Viable Implementation**: The combined user stories represent the smallest complete implementation of the feature capability. No stories for related features, future enhancements, or assumed requirements.

**Cohesion and Coupling**: Each story delivers a meaningful, testable capability. Stories are as independent as possible to enable parallel development.

**Clear Dependencies**: Dependencies are minimal and explicitly documented. Stories are ordered by technical dependencies first, then risk, then value delivery.

## Reference Materials

-   **`references/feature-structure.md`** - Exact format, template, and decomposition principles for feature specifications
-   **`references/quality-checklist.md`** - Validation checklist to use before finalizing any feature description
