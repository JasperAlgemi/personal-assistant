# next Generator

**Purpose:** Create a Next.js application with Azure Container Apps infrastructure and optional database, storage, and Sentry integrations.

**Prerequisite:** Run `customer:init` first to create the customer folder.

## Required Input

| Parameter      | Type   | Description                                                      |
| -------------- | ------ | ---------------------------------------------------------------- |
| `customerName` | string | The name of the customer/project (passed as first positional argument) |
| `name`         | string | The name of the Next.js application (passed as second positional argument) |

## Optional Input

| Parameter                    | Type    | Default   | Description                                                          |
| ---------------------------- | ------- | --------- | -------------------------------------------------------------------- |
| `dockerPort`                 | number  | `4200`    | The port to use for the dev server in docker-compose                 |
| `withDatabase`               | boolean | `false`   | Include database setup (Drizzle ORM + PostgreSQL)                    |
| `postgresVersion`            | string  | `"16"`    | PostgreSQL version (`12`, `13`, `14`, `15`, `16`, `17`)              |
| `withAzureStorage`           | boolean | `false`   | Include Azure Blob Storage setup                                     |
| `useAsReverseProxyForBackend`| boolean | `false`   | Proxy /api to the backend when deploying                             |
| `backendName`                | string  | -         | The name of the backend (required if useAsReverseProxyForBackend=true) |
| `useHttpPassword`            | boolean | `false`   | Use HTTP password authentication for the frontend server             |
| `withSentry`                 | boolean | `false`   | Include Sentry error tracking setup                                  |
| `createSentryProject`        | boolean | `false`   | Automatically create Sentry project via API (requires SENTRY_SCRIPT_TOKEN env var) |
| `sentryDsn`                  | string  | -         | The Sentry DSN for error tracking (not required if createSentryProject=true) |
| `sentryOrg`                  | string  | `"algemi"`| The Sentry organization slug (for source maps upload)                |

## Usage Examples

Basic usage:

```bash
npx nx generate @algemi/nx-generators:next acme-corp webapp
```

With database (Drizzle ORM + PostgreSQL):

```bash
npx nx generate @algemi/nx-generators:next acme-corp webapp \
  --withDatabase=true \
  --postgresVersion=16
```

With Azure Blob Storage:

```bash
npx nx generate @algemi/nx-generators:next acme-corp webapp \
  --withAzureStorage=true
```

With backend reverse proxy:

```bash
npx nx generate @algemi/nx-generators:next acme-corp webapp \
  --useAsReverseProxyForBackend=true \
  --backendName=api
```

Full-featured setup:

```bash
npx nx generate @algemi/nx-generators:next acme-corp webapp \
  --withDatabase=true \
  --withAzureStorage=true \
  --withSentry=true \
  --createSentryProject=true
```

Preview changes:

```bash
npx nx generate @algemi/nx-generators:next acme-corp webapp --dry-run
```
