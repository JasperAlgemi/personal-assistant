# customer:init Generator

**Purpose:** Initialize a new customer folder with Azure infrastructure scaffolding. This generator MUST be run before any other customer-level generators.

## Required Input

| Parameter      | Type   | Description                                                    |
| -------------- | ------ | -------------------------------------------------------------- |
| `customerName` | string | The name of the customer (passed as first positional argument) |

## Optional Input

| Parameter                | Type   | Default                    | Description                                           |
| ------------------------ | ------ | -------------------------- | ----------------------------------------------------- |
| `resourceGroupName`      | string | `{customerName}-rg`        | Azure resource group name (excluding environment tag) |
| `vnetName`               | string | `{customerName}-vnet`      | Azure virtual network name                            |
| `containerRegistryName`  | string | `{customerName}acr`        | Azure container registry name (hyphens removed)       |
| `workspaceName`          | string | `{customerName}-workspace` | Azure Log Analytics workspace name                    |
| `managedEnvironmentName` | string | `{customerName}-me`        | Azure managed environment name                        |

## Usage Examples

Basic usage with customer name only:

```bash
npx nx generate @algemi/nx-generators:customer-init acme-corp
```

With custom resource group and vnet names:

```bash
npx nx generate @algemi/nx-generators:customer-init acme-corp \
  --resourceGroupName=acme-production-rg \
  --vnetName=acme-network
```

Preview changes without creating files:

```bash
npx nx generate @algemi/nx-generators:customer-init acme-corp --dry-run
```

## Generated Structure

Running `customer:init` creates the following structure:

```
apps/{customerName}/
├── infrastructure/                    # Pulumi infrastructure project
│   ├── project.json                  # NX project configuration
│   ├── Pulumi.yaml                   # Pulumi project metadata
│   ├── Pulumi.prod.yaml              # Production stack config
│   ├── .eslintrc.json
│   ├── tsconfig.json
│   ├── package.json
│   ├── README.md
│   └── src/
│       ├── index.ts                  # Pulumi entry point
│       └── components/
│           ├── main.infra-component.ts     # Main infrastructure class
│           └── shared.infra-component.ts   # Shared Azure resources
├── docker-compose.yml                # Development services template
└── docker-compose.env                # Development environment variables
```

## Azure Resources Created

The generated infrastructure project provisions:

1. **Resource Group** - `{resourceGroupName}-{stack}` (e.g., `acme-corp-rg-prod`)
2. **Virtual Network** - With managed environment subnet
3. **Container Registry** - For container image storage
4. **Log Analytics Workspace** - For monitoring and logging
5. **Managed Environment** - For Azure Container Apps hosting

## NX Targets

The generated infrastructure project includes these NX targets:

| Target    | Command                                    | Description          |
| --------- | ------------------------------------------ | -------------------- |
| `lint`    | `nx lint {customerName}-infrastructure`    | Run ESLint           |
| `up`      | `nx up {customerName}-infrastructure`      | Deploy Pulumi stack  |
| `destroy` | `nx destroy {customerName}-infrastructure` | Destroy Pulumi stack |
| `refresh` | `nx refresh {customerName}-infrastructure` | Refresh Pulumi state |
