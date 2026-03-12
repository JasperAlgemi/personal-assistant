# Verification Checklist

Use this checklist before finalizing any refined user story.

## Completeness Checklist

-   [ ] Dependencies section is filled (or "None")
-   [ ] Technical acceptance criteria follows the three-part structure:
    -   [ ] Files and Structure (Quick Overview)
    -   [ ] High-Level Architecture (Understanding the Approach)
    -   [ ] Detailed Implementation (Deep Dive - Only Non-Obvious Details)
-   [ ] All files to be created/modified are listed with brief descriptions
-   [ ] High-level architecture and key decisions are documented with rationale
-   [ ] Non-obvious integration points are specified
-   [ ] Design principles (DRY, SHOC, Clean Code) are applied where relevant
-   [ ] No conflicts with existing code or other user stories identified
-   [ ] Scope is appropriate (not too large or too small)
-   [ ] File structure matches required format:

    ```markdown
    # <TITLE>

    **Depends on:** <DEPENDENCIES>
    <SHORT_DESCRIPTION>

    ## Acceptance criteria

    ## Technical Acceptance criteria

    ## Task breakdown
    ```

## Clarity Checklist

-   [ ] Only non-obvious details are documented (passed through decision tree)
-   [ ] No repetition of information from user story or acceptance criteria
-   [ ] No documentation of standard practices or obvious patterns
-   [ ] Key decisions include rationale (the "why" not just the "what")
-   [ ] Technical terms are used correctly
-   [ ] Diagrams are used only for complex interactions that benefit from visualization
-   [ ] An implementing AI could implement this without guessing on ambiguous points
-   [ ] Reviewers can quickly understand the approach from the file list and architecture sections

## Conciseness Checklist

-   [ ] Every documented detail serves a purpose (resolves ambiguity or clarifies non-obvious choices)
-   [ ] No "filler" content or restating of obvious information
-   [ ] Focus is on decisions, constraints, and rationale rather than step-by-step instructions

## Consistency Checklist

-   [ ] Technical approach aligns with existing code patterns
-   [ ] No conflicts detected with sibling user stories
-   [ ] Architecture follows patterns established in context.md
-   [ ] Dependencies don't create circular references
-   [ ] Naming conventions match project standards
-   [ ] Terminology is consistent throughout

## Implementability Checklist

-   [ ] An implementing AI could determine exact class/interface names and responsibilities
-   [ ] Non-obvious method signatures or parameters are clarified
-   [ ] Integration points with existing code are explicit
-   [ ] All constraints are documented (performance, security, validation)
-   [ ] Error handling approach is specified (if different from project norms)
-   [ ] Data flow is clear (especially for multi-step interactions)
-   [ ] No ambiguous requirements remain

## User Feedback Checklist

-   [ ] All user feedback has been addressed
-   [ ] All `<COMMENT>` tags have been removed
-   [ ] User confirmation was obtained before finalizing
-   [ ] No scope creep occurred during refinement

## Before Submitting

Ask yourself:

-   "Would I be confident sending this to a developer for implementation?"
-   "Are all ambiguities resolved?"
-   "Could someone implement this without asking clarifying questions?"
-   "Does the technical approach align with project goals and existing patterns?"

If you answer "no" to any question, continue refining.
