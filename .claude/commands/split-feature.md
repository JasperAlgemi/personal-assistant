---
allowed-tools: all
description: 'Split feature into its user stories'
---

# /split-feature

## Purpose

Split user stories mentioned in feature feature.md into seperate user story files.

## Usage

```
/split-feature target
```

## Arguments

-   `target` - feature.md file path such as ./aid/<APP_NAME>/<FEATURE_NAME>/feature.md

## Execution

You need to execute in parallel to speed up the process.

1. Extract the APP_NAME and FEATURE_NAME from the path #$1
2. read ./aid/<APP_NAME>/context.md carefully
3. read ./aid/<APP_NAME>/<FEATURE_NAME>/feature.md carefully
4. Put each user story from #$1 in a seperate user story file ./aid/<APP_NAME>/<FEATURE_NAME>/stories/<number starts from 0001>-<user-story-name>.md ,follow the user story numbering in #$1 exactly and do not add any extra work.

The user story in the feature.md file is defined in the following format:

```
<NUMBER>. **<USER_STORY_TITLE>** (depends on user story <NUMBERS>) - <DESCRIPTION>
```

Please convert this to the following format in the user story markdown file

```
# User Story <number starts from 0001>: <USER_STORY_TITLE>

**Depends on:** User story <NUMBERS>

<DESCRIPTION>
```
