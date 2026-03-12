---
name: refine-project
description: This skill synthesizes diverse project inputs (customer interviews, meeting notes, requirements documents) into a concise, AI-optimized project context document. It should ALWAYS be used when defining project scope from multiple sources, creating a new context.md file, or editing an existing ./aid/<PROJECT_NAME>/context.md to refine scope based on stakeholder feedback.
---

# Project Scope Definer

## Purpose

This skill transforms unstructured project inputs into a clear, concise context document that serves as the foundation for feature implementation. By synthesizing information from customer interviews, stakeholder meetings, requirements documents, and other sources, it creates a token-efficient project reference that eliminates ambiguity and guides AI agents in implementation decisions.

## When to Use This Skill

Activate this skill when:

-   **Creating** a new `./aid/<PROJECT_NAME>/context.md` file from scratch
-   **Editing** an existing `./aid/<PROJECT_NAME>/context.md` to refine or update scope
-   Synthesizing customer interview transcriptions into project context
-   Converting meeting notes and stakeholder requirements into structured scope
-   Refining existing project scope based on stakeholder feedback
-   Establishing clear boundaries between what is and isn't in scope

## How to Use This Skill

When using this skill, follow these steps:

### 1. Prepare Your Inputs

Gather project materials from any of these sources:

-   Customer interview transcriptions or recordings
-   Meeting notes from stakeholder discussions
-   Product requirements documents (PRDs)
-   Feature specifications
-   Business objectives and goals
-   Design mockups or wireframes
-   Technical constraints or architecture notes

### 2. Provide the Project Name

Ensure you specify the project name. If not provided, ask the user for it. The project name determines the output location: `./aid/<PROJECT_NAME>/context.md`

### 3. Extract Essential Context

Focus on three core dimensions:

-   **Customer Profile**: Who is using the application? What are their key characteristics?
-   **Key Stakeholders**: Who drives decisions and priorities?
-   **Application Purpose**: What problem does it solve?

### 4. Create the Context Document

Generate a `context.md` file with exactly two sections:

#### Context

A single paragraph (max 3-4 sentences) describing the customer, stakeholders, and their key needs.

#### App Scope

A single paragraph (max 3-4 sentences) defining what the application does and its clear boundaries.

**Critical constraint**: Keep both sections concise. This document should be token-efficient while providing sufficient context for AI implementation.

### 5. Handle Feedback and Edits

Users can provide feedback by adding `<COMMENT>` tags in the context.md file. When you see comments:

-   Read and understand the feedback
-   Implement the requested changes
-   Remove the `<COMMENT>` tags once addressed

## Editing Existing Context Documents

When a user asks to edit or refine an existing `./aid/<PROJECT_NAME>/context.md` file:

1. **Read the current file** to understand the existing context and scope
2. **Check for feedback comments** marked with `<COMMENT>` tags
3. **Gather new inputs** if the user is providing additional information
4. **Update the document** while maintaining the two-section structure (Context and App Scope)
5. **Preserve consistency** - keep the concise, token-efficient style
6. **Remove comments** once implemented
7. **Confirm changes** with the user before saving

### Common Editing Scenarios

-   **Adding clarifications**: Refine existing descriptions based on new stakeholder input
-   **Expanding scope**: Update App Scope when new capabilities are identified
-   **Narrowing scope**: Explicitly document what's moving out of scope
-   **Updating stakeholders**: Reflect changes in key decision-makers or users
-   **Resolving contradictions**: Clarify conflicting information from different sources

## Example Workflow

**User Input:**

> "I have three customer interview transcripts and some initial notes. Can you help me create a project context document for our new mobile app project?"

**Your Process:**

1. Ask for the project name if not provided
2. Read all three interview transcripts and notes
3. Extract who the customers are, what problems they face, and what they need
4. Identify key stakeholders and decision-makers
5. Determine application purpose and clear scope boundaries
6. Create `./aid/<PROJECT_NAME>/context.md` with Context and App Scope sections
7. Confirm the file location with the user

## Best Practices

-   **Conciseness over completeness**: Token efficiency matters. Include only what's essential for AI implementation.
-   **Clear boundaries**: Explicitly state what is NOT in scope. This prevents scope creep.
-   **Avoid duplication**: Information lives in context.md, not scattered across multiple files.
-   **Highlight contradictions**: If inputs conflict, surface these issues and suggest resolution approaches.
-   **User confirmation**: Always confirm the project name and output location before creating the file.
