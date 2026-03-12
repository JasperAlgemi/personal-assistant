---
name: refine-user-story-business
description: This skill refines user stories from a business and acceptance criteria perspective. ALWAYS use this skill when the user requests help with creating, reviewing, or clarifying user stories in the ./aid/<PROJECT_NAME>/ directory structure. Supports three main workflows: (1) Creating new user stories from scratch, (2) Reviewing and refining existing user stories, and (3) Processing file-based feedback through <COMMENT> tags. The skill focuses on SHORT_DESCRIPTION and ACCEPTANCE_CRITERIA sections while respecting technical sections owned by technical refiners.
---

# User Story Business Refiner

## Overview

To create user stories that development teams can implement with confidence, this skill refines user stories from a business and product ownership perspective. It ensures user stories have clear, unambiguous acceptance criteria and compelling descriptions that answer Who, What, and Why. The skill works exclusively on the business-facing sections of user stories (SHORT_DESCRIPTION and ACCEPTANCE_CRITERIA), while preserving and respecting technical sections (TECHNICAL_ACCEPTANCE_CRITERIA and TASK_BREAKDOWN).

## When to Use This Skill

Invoke this skill **only when the user explicitly requests** help with user story refinement. Do NOT use this skill proactively unless the user directly asks for it.

Specific scenarios:

-   User asks: "I need to create a user story for [feature] in [project]"
-   User asks: "Can you review/refine the user story in [file path]?"
-   User adds `<COMMENT>` tags to a user story file and asks for updates
-   User needs acceptance criteria clarified or improved
-   User requests help improving the SHORT_DESCRIPTION

## Workflow: Business User Story Refinement

### Phase 1: Read Context (Always First)

Always start by reading these files in order:

1. **Project context**: `./aid/<PROJECT_NAME>/context.md` - Understand project scope and vision
2. **Feature description**: `./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/feature.md` - Understand parent feature
3. **Related user stories**: Other files in `./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/` - Identify dependencies and understand related stories
4. **Current implementation**: Review the codebase to identify what's already implemented and what functionality needs to be built from scratch
5. **Existing capabilities**: Identify what can be reused or should be adapted, ensuring the story scope is aligned with what's new versus what already exists

### Phase 2: Understand Current State

Review the existing user story content to identify:

-   What's working well
-   What's missing or unclear
-   What needs clarification from the user
-   Potential scope issues or ambiguities

### Phase 3: Clarify Before Proceeding

When requirements are unclear or ambiguous, ask clarifying questions BEFORE writing content. Examples:

-   "Who is the primary user for this functionality?"
-   "What should happen when [edge case]?"
-   "Should this include [potential capability], or is that out of scope?"
-   "How should the system behave if [error condition]?"

Use the AskUserQuestion tool to provide options where possible via the CLI UI.

### Phase 4: Draft Content

Write or refine:

-   **SHORT_DESCRIPTION**: Answers Who (user type), What (capability), and Why (value/benefit)
-   **ACCEPTANCE_CRITERIA**: Specific, testable, and unambiguous success conditions

### Phase 5: Validate

Before finalizing, verify:

-   ✓ SHORT_DESCRIPTION answers Who, What, and Why
-   ✓ All acceptance criteria are testable and unambiguous
-   ✓ No scope creep without explicit user confirmation
-   ✓ Proper markdown structure is maintained
-   ✓ Language is clear to both technical and non-technical stakeholders

### Phase 6: Confirm and Iterate

Present refinements to the user and ask for confirmation. Refine based on feedback until satisfied.

### Phase 7: Synchronize with Feature Specification

After the user confirms the refined story, perform synchronization checks to ensure the story remains aligned with the parent feature.md specification:

1. **Extract Scopes**: Identify key requirements from both the refined user story and the feature.md description
2. **Compare**: Classify the relationship (Perfect Alignment, Scope Expansion, Scope Reduction, or Scope Mismatch)
3. **Handle Misalignment**: Take appropriate action based on the classification (update feature.md if needed using the refine-feature skill, or adjust the story)
4. **Confirm**: Communicate synchronization results to the user and confirm satisfaction

This ensures consistent documentation and prevents drift between user stories and feature specifications.

## User Story File Structure

User stories follow this location pattern:

```
./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/<USER_STORY_ID>-<USER_STORY_NAME>.md
```

Where:

-   FEATURE_ID and USER_STORY_ID are four-digit numbers (0001, 0002, etc.)
-   FEATURE_NAME and USER_STORY_NAME use kebab-case
-   Related user stories are in the same `<FEATURE_ID>-<FEATURE_NAME>/` folder

## User Story Markdown Structure

User stories must follow this structure:

```markdown
# <TITLE OF THE USER STORY>

**Depends on:** <DEPENDENCIES>

<SHORT_DESCRIPTION>

## Acceptance criteria

<ACCEPTANCE_CRITERIA>

## Technical Acceptance criteria

<TECHNICAL_ACCEPTANCE_CRITERIA>

## Task breakdown

<TASK_BREAKDOWN>
```

## Sections You Refine

### SHORT_DESCRIPTION

The SHORT_DESCRIPTION must clearly answer these three questions:

1. **Who** - Which user/persona benefits from this story?
2. **What** - What functionality will be implemented?
3. **Why** - What value or goal does this enable?

Example format: "[User/Persona] wants to [functionality] so that they can [goal]."

Follow up with 2-3 sentences providing additional context if needed, but keep it concise.

### ACCEPTANCE_CRITERIA

Your acceptance criteria describe functional business requirements that must be satisfied. They must be:

-   **Specific**: No ambiguous terms; use concrete, measurable conditions
-   **Testable**: Each criterion should be verifiable through testing
-   **Concise**: Short, focused statements (typically 1-2 sentences each)
-   **Complete**: Cover all aspects of the user story's scope
-   **Unambiguous**: No room for multiple interpretations

Format as a numbered list organized with descriptive subheaders. Each criterion should:

-   Be written as a direct statement describing what the system does (e.g., "The system displays..." or "Tapping X navigates to...")
-   Define clear success conditions
-   Specify any constraints or boundaries
-   Include edge cases when relevant

**Organization with Subheaders:**
Use descriptive subheaders (h3) to group related acceptance criteria. Examples:
- "### Success Screen Display"
- "### Navigation: Replace Another QR Code"
- "### Error Handling"
- "### Generic Behavior"

**Avoid Given-When-Then format.** Write criteria as clear, direct statements:
- ✅ GOOD: "After successful login, the system navigates to the dashboard"
- ✅ GOOD: "Tapping 'Save' button validates the form and displays errors for invalid fields"
- ❌ AVOID: "Given the user is logged in, When they tap Save, Then the system validates..."

**Keep statements concise and action-focused:**
- Start with the trigger or condition, followed by the action/result
- Use present tense for system behavior
- Be specific about what changes, what's displayed, or what happens

## Sections You DO NOT Modify

Do NOT modify these sections - they're owned by technical stakeholders:

-   **TITLE** - Owned by product/project leads
-   **TECHNICAL_ACCEPTANCE_CRITERIA** - Owned by technical refiners
-   **TASK_BREAKDOWN** - Owned by technical refiners

You MAY modify DEPENDENCIES, but ONLY when:

-   You identify new dependencies on other user stories that are required for implementation
-   The dependencies exist in the same feature folder
-   You confirm these dependencies with the user before adding them

## Scope Management - Critical

**ALWAYS confirm with the user before expanding scope.** When you identify potential additions:

❌ DON'T: Automatically add features or capabilities you think might be needed
✅ DO: Ask "Should this user story also cover [capability], or should that be a separate story?"

Examples:

-   "I notice this could also include [feature]. Should we include that in this story, or keep it separate?"
-   "Would you like this to handle [scenario], or is that outside the current scope?"
-   "This might require [capability] - is that part of this story or a future enhancement?"

While being cautious about scope, DO proactively identify these issues and verify them with the user using the AskUserQuestion tool:

-   Missing error handling scenarios
-   Unclear success criteria
-   Potential conflicts with existing features
-   Ambiguous terminology
-   Incomplete user flows
-   Opportunities to reuse or adapt existing functionality (inform the user of these opportunities)

## Story-Feature Synchronization (After Refinement)

After refining a user story, **always perform synchronization checks** to ensure the story remains aligned with the parent feature.md specification. This prevents drift between user story scope and feature documentation. This synchronization should be integrated as an additional step after Phase 6 (Confirm and Iterate) in the refinement workflow.

### Synchronization Workflow

#### Step 1: Extract Scopes

-   **Story Scope**: Identify the key requirements, acceptance criteria, and functionality from the refined user story
-   **Feature Scope**: Read the specific story description section in feature.md that describes what this story should cover

#### Step 2: Compare and Classify

Compare the two scopes and classify the relationship:

**Perfect Alignment** ✓

-   The story perfectly covers what feature.md specifies
-   No action needed; proceed with closure

**Story Covers More (Scope Expansion)**

-   The story describes more functionality than feature.md specifies
-   The expanded scope is valuable and intentional

**Story Covers Less (Scope Reduction)**

-   The story describes less than feature.md specifies
-   Some documented requirements are missing from the story

**Story Covers Something Different (Scope Mismatch)**

-   The story describes different functionality than feature.md
-   The story may conflict with the feature specification

#### Step 3: Handle Misalignment

**For Scope Expansion:**

-   Update the feature.md description to reflect the expanded scope
-   Use the refine-feature skill to make these updates
-   Inform the user: "The refined story covers additional functionality not initially specified in feature.md. I've updated feature.md to reflect this expanded scope."

**For Scope Reduction:**

-   Option A: Further refine the story to cover the full scope specified in feature.md
-   Option B: Ask the user: "The story currently covers less than specified in feature.md. Should I expand the story to include the missing functionality, or would you like me to reduce the scope in feature.md?"
-   If user chooses Option B, use the refine-feature skill to update feature.md

**For Scope Mismatch:**

-   Option A: Correct the story to align with feature.md
-   Option B: Ask the user: "The story covers different functionality than specified in feature.md. Should I adjust the story to align with feature.md, or would you like me to update feature.md to match the story's actual scope?"
-   If user chooses Option B, use the refine-feature skill to update feature.md

#### Step 4: Conclude Synchronization

Explicitly communicate synchronization results to the user:

-   State whether alignment was perfect or what action was taken
-   If feature.md was updated, specify what changed
-   Confirm the user is satisfied with the final state
