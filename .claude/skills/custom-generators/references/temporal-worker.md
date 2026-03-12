# temporal-worker Generator

**Purpose:** Create a Temporal worker for workflow orchestration with optional database support.

**Prerequisite:** Run `customer:init` first to create the customer folder.

## Required Input

| Parameter      | Type   | Description                                                      |
| -------------- | ------ | ---------------------------------------------------------------- |
| `customerName` | string | The name of the customer (passed as first positional argument)   |
| `name`         | string | The name of the worker project (passed as second positional argument) |
| `namespace`    | string | The Temporal namespace to use for the worker                     |
| `taskQueue`    | string | The Temporal task queue to use for the worker                    |

## Optional Input

| Parameter                   | Type    | Default | Description                                           |
| --------------------------- | ------- | ------- | ----------------------------------------------------- |
| `dockerPort`                | number  | `8080`  | The port of the docker container                      |
| `database`                  | boolean | `false` | Whether to add a database to the backend              |
| `databaseServerName`        | string  | -       | The name of the database server                       |
| `databaseUser`              | string  | -       | The database user                                     |
| `databasePassword`          | string  | -       | The database password for development                 |
| `databaseSubnetName`        | string  | -       | The name of the database subnet                       |
| `databaseSubnetAddressPrefix` | string | -      | The address prefix of the database subnet             |
| `databaseDockerPort`        | number  | -       | The port of the database docker container             |

## Usage Examples

Basic usage:

```bash
npx nx generate @algemi/nx-generators:temporal-worker acme-corp worker \
  --namespace=acme-workflows \
  --taskQueue=main-queue
```

With database:

```bash
npx nx generate @algemi/nx-generators:temporal-worker acme-corp worker \
  --namespace=acme-workflows \
  --taskQueue=main-queue \
  --database=true \
  --databaseServerName=worker-db \
  --databaseUser=postgres \
  --databasePassword=devpassword \
  --databaseSubnetName=database \
  --databaseDockerPort=5433
```

With custom docker port:

```bash
npx nx generate @algemi/nx-generators:temporal-worker acme-corp worker \
  --namespace=acme-workflows \
  --taskQueue=main-queue \
  --dockerPort=9090
```

Preview changes:

```bash
npx nx generate @algemi/nx-generators:temporal-worker acme-corp worker \
  --namespace=acme-workflows \
  --taskQueue=main-queue \
  --dry-run
```
