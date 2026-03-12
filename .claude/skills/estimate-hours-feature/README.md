# Feature Hours Estimator Skill

This skill helps Claude estimate development and UX design hours for features in the aid directory structure.

## Skill Structure

-   **SKILL.md**: Complete guidance for feature estimation, including responsibilities, guidelines, output formats, and orchestration workflows
-   **scripts/**: Empty (estimation logic is procedural and doesn't require reusable scripts)
-   **references/**: Empty (all guidelines are embedded in SKILL.md for quick reference)
-   **assets/**: Empty (skill produces markdown output, no template assets needed)

## When to Use

This skill is triggered when:

1. Users explicitly request time estimates for features
2. Users ask "how long will this take" in the context of features
3. Users mention reviewing or planning feature work with resource allocation needs
4. Feature documentation has been created or updated and planning is the next logical step

## Key Features

-   **Single Feature Estimation**: Analyzes individual features and returns structured estimation data
-   **Multiple Feature Orchestration**: Handles coordinating multiple feature estimates and consolidating them into a single summary file
-   **Structured Output**: Returns markdown-formatted data that can be easily parsed and combined
-   **Quality Assurance**: Includes comprehensive checklist to ensure estimation accuracy and consistency
