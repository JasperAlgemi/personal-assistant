---
name: custom-generators
description: This skill explains how to run custom NX generators defined in node/plugins/nx-generators for creating customer environments and applications. Use this skill when initializing new customer folders, creating NestJS backends, Angular frontends, Next.js apps, or adding database/infrastructure capabilities.
---

# Customer Generators

## Overview

The Algemi monorepo includes custom NX generators located in `node/plugins/nx-generators` for scaffolding customer environments and applications with Azure infrastructure. These generators follow a hierarchy where `customer:init` must run first to create the customer folder structure before any application generators can be used.

## Generator Hierarchy

```
customer-init (MUST run first)
├── angular-frontend
├── nest-backend
├── next
├── temporal-worker
└── nest-backend-database (add-on for existing nest-backend)
```

## Generator Invocation

All generators are invoked using the NX CLI with the following pattern:

```bash
npx nx generate @algemi/nx-generators:<generator-name> [positional-args] [--options]
```

To preview changes without writing files, add `--dry-run`:

```bash
npx nx generate @algemi/nx-generators:<generator-name> <args> --dry-run
```

**Note:** If required positional arguments are not provided on the command line, the generator will interactively prompt for them via the CLI.

## Available Generators

| Generator               | Purpose                                                    | Reference                                      |
| ----------------------- | ---------------------------------------------------------- | ---------------------------------------------- |
| `customer-init`         | Initialize a new customer folder with Azure infrastructure | [Details](references/customer-init.md)         |
| `nest-backend`          | Create a NestJS backend application                        | [Details](references/nest-backend.md)          |
| `angular-frontend`      | Create an Angular frontend application                     | [Details](references/angular-frontend.md)      |
| `next`                  | Create a Next.js application with Azure deployment         | [Details](references/next.md)                  |
| `temporal-worker`       | Create a Temporal worker for workflow orchestration        | [Details](references/temporal-worker.md)       |
| `nest-backend-database` | Add database configuration to existing NestJS backend      | [Details](references/nest-backend-database.md) |

## Prerequisites

Before running generators:

1. **NX Workspace** - Must be in an initialized NX workspace
2. **Pulumi CLI** - Required for infrastructure deployment
3. **Azure CLI** - Required for Azure resource management
4. **Node.js** - Ensure dependencies are installed with `npm install`

## Generator Source Location

All generator implementations are located at:

```
node/plugins/nx-generators/src/
├── customer-init/
├── nest-backend/
├── angular-frontend/
├── next/
├── temporal-worker/
└── nest-backend-database/
```

Each generator directory contains:

-   `schema.json` - Input parameter definitions with prompts
-   `schema.d.ts` - TypeScript interface for options
-   `<generator>.ts` - Main generator implementation
-   `<generator>.spec.ts` - Unit tests
