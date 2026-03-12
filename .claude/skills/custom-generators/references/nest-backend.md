# nest-backend Generator

**Purpose:** Create a NestJS backend application with Azure Container Apps infrastructure.

**Prerequisite:** Run `customer:init` first to create the customer folder.

## Required Input

| Parameter      | Type   | Description                                                    |
| -------------- | ------ | -------------------------------------------------------------- |
| `customerName` | string | The name of the customer (passed as first positional argument) |
| `name`         | string | The name of the backend (passed as second positional argument) |

## Optional Input

| Parameter                   | Type    | Default | Description                                         |
| --------------------------- | ------- | ------- | --------------------------------------------------- |
| `dockerPort`                | number  | -       | The port of the backend exposed to the host         |
| `database`                  | boolean | `false` | Whether to add a database to the backend            |
| `databaseServerName`        | string  | -       | The name of the database server (required if database=true) |
| `databaseUser`              | string  | -       | The database user (required if database=true)       |
| `databasePassword`          | string  | -       | The database password for development (required if database=true) |
| `databaseSubnetName`        | string  | -       | The name of the database subnet (required if database=true) |
| `databaseSubnetAddressPrefix` | string | -      | The address prefix of the database subnet           |
| `databaseDockerPort`        | number  | -       | The port of the database docker container (required if database=true) |
| `sentry`                    | boolean | `false` | Whether to add Sentry error tracking                |

## Usage Examples

Basic usage:

```bash
npx nx generate @algemi/nx-generators:nest-backend acme-corp api
```

With database:

```bash
npx nx generate @algemi/nx-generators:nest-backend acme-corp api \
  --database=true \
  --databaseServerName=acme-db \
  --databaseUser=postgres \
  --databasePassword=devpassword \
  --databaseSubnetName=database \
  --databaseDockerPort=5432
```

With Sentry error tracking:

```bash
npx nx generate @algemi/nx-generators:nest-backend acme-corp api --sentry=true
```

Preview changes:

```bash
npx nx generate @algemi/nx-generators:nest-backend acme-corp api --dry-run
```
