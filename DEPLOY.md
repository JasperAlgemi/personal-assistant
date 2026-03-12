# Deploying to LeafCloud

This guide walks through deploying the Personal Assistant to a LeafCloud (OpenStack) VM using Pulumi.

## Prerequisites

- Node.js 20+
- Docker
- [Pulumi CLI](https://www.pulumi.com/docs/install/)
- A GitHub account with a Personal Access Token (PAT) that has `write:packages` scope

## 1. LeafCloud Account

1. Create an account at [leafcloud.nl](https://www.leafcloud.nl)
2. Go to **Identity → Application Credentials** and download your `openrc.sh` file
3. Source it before running any deploy commands:
   ```bash
   source openrc.sh
   ```

## 2. SSH Key

Upload your existing SSH public key to LeafCloud:

1. Go to **Compute → Key Pairs** in the LeafCloud dashboard
2. Click **Import Public Key**
3. Name it `deployer` (must match `sshKeyName` in Pulumi config)
4. Paste your `~/.ssh/id_ed25519.pub` (or whichever key you use)

## 3. GitHub Repository

```bash
# Create the repo on GitHub, then:
git remote add origin git@github.com:JasperAlgemi/personal-assistant.git
git push -u origin main
```

## 4. Log in to GHCR

Create a GitHub PAT with `write:packages` scope, then:

```bash
echo "<YOUR_PAT>" | docker login ghcr.io -u JasperAlgemi --password-stdin
```

## 5. Build & Push Docker Image

```bash
npm run docker:build
npm run docker:push
```

Make sure the GHCR package visibility is set to **public** (or the VM will need credentials to pull).
Go to `https://github.com/users/JasperAlgemi/packages/container/personal-assistant/settings` and set visibility to public.

## 6. Pulumi Setup

```bash
cd infra
npm install
pulumi stack init prod

# Set your database password (will be encrypted in Pulumi state)
pulumi config set --secret personal-assistant:dbPassword "<your-secure-password>"
```

## 7. Deploy

Make sure your OpenStack credentials are sourced (`source openrc.sh`), then:

```bash
# Preview what will be created
npm run deploy:preview

# Deploy for real
npm run deploy
```

Pulumi will output the floating IP of your VM.

## 8. Verify

```bash
# SSH into the VM (may take a minute for cloud-init to finish)
ssh ubuntu@<FLOATING_IP>

# Check containers are running
sudo docker compose -f /opt/assistant/docker-compose.yml ps

# Check logs
sudo docker compose -f /opt/assistant/docker-compose.yml logs
```

## 9. Run Database Migration

```bash
ssh ubuntu@<FLOATING_IP>
sudo docker compose -f /opt/assistant/docker-compose.yml exec app sh

# Inside the container — push the schema to the database
npx drizzle-kit push
```

## 10. Access the App

Open `http://<FLOATING_IP>` in your browser.

## Enabling HTTPS

When you're ready to point a domain at the server:

1. Add a DNS A record pointing your domain to the floating IP
2. SSH into the VM and edit `/opt/assistant/Caddyfile`:
   ```
   yourdomain.com {
     reverse_proxy app:3000
   }
   ```
3. Restart Caddy:
   ```bash
   sudo docker compose -f /opt/assistant/docker-compose.yml restart caddy
   ```

Caddy will automatically provision a Let's Encrypt certificate.

## Redeploying After Code Changes

```bash
npm run docker:build
npm run docker:push
ssh ubuntu@<FLOATING_IP> "sudo docker compose -f /opt/assistant/docker-compose.yml pull app && sudo docker compose -f /opt/assistant/docker-compose.yml up -d app"
```
