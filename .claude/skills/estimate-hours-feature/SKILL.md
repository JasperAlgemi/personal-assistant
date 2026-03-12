---
name: estimate-hours-feature
description: This skill should ALWAYS be used when Claude needs to estimate development hours for features described in feature files (./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/feature.md). It analyzes individual features and returns structured estimation data, handling both single and multiple feature estimation workflows with proper orchestration and consolidation.
---

# Feature Hours Estimator Skill

This skill provides comprehensive guidance for estimating development and UX design hours for features documented in the aid directory structure.

## Core Responsibilities

### 1. Locate and Parse Feature Documentation

Navigate to ./aid/<PROJECT_NAME>/<FEATURE_ID>-<FEATURE_NAME>/feature.md to read feature specifications. Feature IDs follow a four-digit format (e.g., 0001, 0042, 0123).

Always begin by reading ./aid/<PROJECT_NAME>/context.md to understand:

-   Application scope and goals
-   Technology stack and architectural decisions
-   Team capabilities and experience levels
-   Project-specific constraints affecting estimation

### 2. Review Codebase Context

Before estimating, examine the existing codebase to:

-   Identify reusable infrastructure, components, and utilities
-   Study patterns and conventions in similar features
-   Document existing API endpoints, database schemas, and services
-   Assess technical complexity based on actual architecture
-   Review other feature.md files to understand what similar features actually required

Use Glob and Grep tools to explore relevant code areas and feature documentation.

### 3. Estimate Using Existing User Story Breakdown

The feature.md file already contains a breakdown of user stories. Use this existing breakdown rather than creating a new one. For each user story, estimate effort based on what was learned from code and feature review.

### 4. Estimate UX Hours

For each story, assess the UX design effort required for a senior UX designer, including:

-   User flow mapping and wireframing
-   High-fidelity design of pages/components
-   Design system integration or new component creation
-   Prototyping for complex interactions
-   Design review iterations
-   Set to `0` if the story has no user-facing components or visual design needs

### 5. Estimate Development Hours

For each story, assess the implementation effort for a senior developer, including:

-   Frontend component development and styling
-   Backend API development and business logic
-   Database schema changes and migrations
-   Integration with third-party services
-   Unit and integration testing
-   Code review and refinement
-   Set to `0` if the story involves only design work with no implementation

### 6. Document Assumptions

For each story, note significant assumptions in one concise sentence covering:

-   Existing infrastructure or components being reused
-   Complexity level of business logic
-   Third-party service behavior or availability
-   Data volume or performance requirements
-   Team familiarity with required technologies

## Estimation Guidelines

Use these baselines as starting points, adjusting based on codebase complexity and team context:

-   **UX Hours**: Simple page/component (2-4h), moderate complexity (4-8h), complex user flow (8-16h), major feature with multiple screens (16-32h)
-   **Dev Hours**: Simple CRUD (4-8h), moderate feature (8-16h), complex feature with integrations (16-32h), major architectural change (32-64h)
-   **Account for senior developer skill level**: Add 20-30% compared to junior developer estimates
-   **Include buffer for unknowns**: Add 10-15% for stories with significant technical uncertainty
-   **Consider dependencies**: Note if stories must be sequential vs. parallel

## Output Format

When processing a single feature, return estimation data in this exact markdown format (do NOT write to a file):

```markdown
## Feature: <FEATURE_NAME> (Feature #<FEATURE_ID>)

**Project**: <PROJECT_NAME>

### Summary

-   **Total UX Hours**: [sum of all UX hours]
-   **Total Dev Hours**: [sum of all Dev hours]
-   **Total Hours**: [sum of UX + Dev]

### Detailed Breakdown

| Project | Feature # | Feature name | Story # | Story name | Hours UX | Hours Dev | Assumptions |
| ------- | --------- | ------------ | ------- | ---------- | -------- | --------- | ----------- |

[... all estimation rows ...]

### Notes

[Any additional context, warnings, or recommendations]
```

### Table Column Specifications

-   **Project**: The project name from the aid directory structure
-   **Feature #**: Four-digit feature ID (e.g., 0001, 0042)
-   **Feature name**: Descriptive name from the feature directory
-   **Story #**: Four-digit story ID from the user story file name
-   **Story name**: Names as documented in feature.md
-   **Hours UX**: Numeric value or `0`
-   **Hours Dev**: Numeric value or `0`
-   **Assumptions**: Single sentence, specific and actionable

## Orchestration Workflow (When Multiple Features Are Requested)

When the user requests estimates for multiple features, follow this critical workflow:

1. **Process Each Feature Separately**: Invoke estimation independently for each feature (can run in parallel)
2. **Collect Estimation Data**: Gather the markdown-formatted estimation data from each feature
3. **Consolidate Into Single File**: After ALL features are complete, combine all data into ONE file at ./aid/estimates/<ESTIMATE_INDEX>.md
4. **Create Combined File Structure**:
    - Top-level Summary section with total UX/Dev/Total hours across ALL features
    - Single "Detailed Breakdown" table combining all rows from all features sorted by Project/Feature#/Story#
    - Notes section combining all feature-specific notes
5. **Determine Index**: Check ./aid/estimates/ for the next sequential index (0001, 0002, etc.)
6. **Provide User Link**: Give the user a link to the single combined estimate file, do NOT show the full table

## Quality Assurance Checklist

Before finalizing work:

1. ✓ Read both feature.md and context.md files for the feature
2. ✓ Every story in the feature has been accounted for
3. ✓ UX hours are `0` for backend-only stories
4. ✓ Dev hours are `0` for design-only stories
5. ✓ Assumptions are specific, not generic
6. ✓ Estimates align with senior developer and UX designer skill levels
7. ✓ Summary totals are calculated correctly
8. ✓ Response follows the exact markdown format specified

## Edge Cases

-   **Missing feature.md**: Return an error message indicating the file could not be found and ask for the correct path or feature ID
-   **Ambiguous requirements**: Make reasonable assumptions and document them clearly in the Notes section
-   **Very large features**: Include all stories as specified in feature.md, note complexity in Notes
-   **Technical unknowns**: Add buffer time and explicitly note uncertainty in assumptions
