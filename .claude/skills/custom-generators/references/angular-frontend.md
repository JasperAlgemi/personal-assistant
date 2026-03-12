# angular-frontend Generator

**Purpose:** Create an Angular frontend application with Azure Container Apps infrastructure.

**Prerequisite:** Run `customer:init` first to create the customer folder.

## Required Input

| Parameter      | Type   | Description                                                    |
| -------------- | ------ | -------------------------------------------------------------- |
| `customerName` | string | The name of the customer (passed as first positional argument) |
| `name`         | string | The name of the frontend (passed as second positional argument) |

## Optional Input

| Parameter                    | Type    | Default | Description                                                          |
| ---------------------------- | ------- | ------- | -------------------------------------------------------------------- |
| `dockerPort`                 | number  | -       | The port to use for the frontend server                              |
| `useAsReverseProxyForBackend`| boolean | `false` | Use the frontend server as reverse proxy for the backend when deploying |
| `useHttpPassword`            | boolean | `false` | Use HTTP password authentication for the frontend server             |
| `backendName`                | string  | -       | The name of the backend (required if useAsReverseProxyForBackend=true) |
| `sentry`                     | boolean | `false` | Whether to add Sentry error tracking                                 |

## Usage Examples

Basic usage:

```bash
npx nx generate @algemi/nx-generators:angular-frontend acme-corp webapp
```

With backend reverse proxy:

```bash
npx nx generate @algemi/nx-generators:angular-frontend acme-corp webapp \
  --useAsReverseProxyForBackend=true \
  --backendName=api
```

With HTTP password protection:

```bash
npx nx generate @algemi/nx-generators:angular-frontend acme-corp webapp \
  --useHttpPassword=true
```

With Sentry error tracking:

```bash
npx nx generate @algemi/nx-generators:angular-frontend acme-corp webapp --sentry=true
```

Preview changes:

```bash
npx nx generate @algemi/nx-generators:angular-frontend acme-corp webapp --dry-run
```
