# Feature Quality Assurance Checklist

Before finalizing any feature description, use this checklist to validate quality:

## Requirement Clarity

-   [ ] Stakeholder is clearly identified (who is requesting this feature?)
-   [ ] Capability is clearly stated (what do they want to be able to do?)
-   [ ] Business value is explicitly stated (why do they need this?)
-   [ ] The "Reason for the Feature" section reads as a cohesive statement

## User Story Completeness

-   [ ] User stories cover ALL aspects of the feature
-   [ ] NO functionality mentioned in "Reason for the Feature" is missing from the user stories
-   [ ] The stories represent the MINIMAL viable implementation (no assumed or inferred scope)
-   [ ] Each story adds meaningful value to the feature

## User Story Quality

-   [ ] Each story has a clear, descriptive title
-   [ ] Each story has a description (1-3 sentences) that explains the capability
-   [ ] Descriptions focus on WHAT will be delivered, not HOW it will be implemented
-   [ ] No story description lists individual implementation tasks (those belong in acceptance criteria, not here)

## Dependencies

-   [ ] Dependencies are correctly identified
-   [ ] Dependencies are minimal (stories are as independent as possible)
-   [ ] No circular dependencies exist
-   [ ] Dependency statements follow the required format: "(depends on user story X)" or "(depends on user stories X, Y)"

## Story Ordering

-   [ ] Stories are ordered logically (infrastructure before features, de-risk early, deliver value incrementally)
-   [ ] Sequential numbering is correct (1, 2, 3, etc.)
-   [ ] If the ordering seems unusual, can you explain why with technical or business reasoning?

## Cohesion and Coupling

-   [ ] Each story represents a cohesive unit of functionality
-   [ ] Stories are loosely coupled, enabling parallel development
-   [ ] If two stories seem tightly coupled, could they be merged or restructured?

## Formatting

-   [ ] Feature name is clear and concise
-   [ ] User story format exactly matches the template: `<NUMBER>. **<TITLE>** (dependencies) - <DESCRIPTION>`
-   [ ] All `<COMMENT>` tags have been addressed and removed
-   [ ] File follows the required structure (Feature Name → Reason → Work Breakdown)

## Scope Boundaries

-   [ ] All stories in the feature are EXPLICITLY required for the stated capability
-   [ ] NO stories are included based on assumptions about what might be useful
-   [ ] NO stories represent future enhancements or "nice-to-haves"
-   [ ] If there is any doubt about whether a story should be included, this was discussed with the user
