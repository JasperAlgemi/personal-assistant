# nest-backend-database Generator

**Purpose:** Add database configuration (PostgreSQL) to an existing NestJS backend application.

**Prerequisite:** Run `nest-backend` generator first to create the NestJS backend.

## Required Input

| Parameter            | Type   | Description                                                      |
| -------------------- | ------ | ---------------------------------------------------------------- |
| `customerName`       | string | The name of the customer (passed as first positional argument)   |
| `backendName`        | string | The name of the existing NestJS app (passed as second positional argument) |
| `databaseName`       | string | The name of the database                                         |
| `databaseUser`       | string | The database user                                                |
| `databasePassword`   | string | The database password for development                            |

## Optional Input

| Parameter                   | Type   | Default        | Description                                     |
| --------------------------- | ------ | -------------- | ----------------------------------------------- |
| `databaseServerName`        | string | -              | The name of the database server                 |
| `databaseSubnetName`        | string | `"database"`   | The name of the database subnet                 |
| `databaseSubnetAddressPrefix` | string | `"10.0.4.0/24"` | The address prefix of the database subnet      |
| `dockerPort`                | number | `5432`         | The port of the docker container                |

## Usage Examples

Basic usage:

```bash
npx nx generate @algemi/nx-generators:nest-backend-database acme-corp api \
  --databaseName=acme_db \
  --databaseUser=postgres \
  --databasePassword=devpassword
```

With custom server name and subnet:

```bash
npx nx generate @algemi/nx-generators:nest-backend-database acme-corp api \
  --databaseName=acme_db \
  --databaseUser=postgres \
  --databasePassword=devpassword \
  --databaseServerName=acme-postgres \
  --databaseSubnetName=db-subnet \
  --databaseSubnetAddressPrefix=10.0.5.0/24
```

With custom docker port:

```bash
npx nx generate @algemi/nx-generators:nest-backend-database acme-corp api \
  --databaseName=acme_db \
  --databaseUser=postgres \
  --databasePassword=devpassword \
  --dockerPort=5433
```

Preview changes:

```bash
npx nx generate @algemi/nx-generators:nest-backend-database acme-corp api \
  --databaseName=acme_db \
  --databaseUser=postgres \
  --databasePassword=devpassword \
  --dry-run
```
