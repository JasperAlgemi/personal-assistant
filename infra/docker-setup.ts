import * as pulumi from "@pulumi/pulumi";

export function getCloudInit(dbPassword: pulumi.Output<string>): pulumi.Output<string> {
  return dbPassword.apply((pw) => `#!/bin/bash
set -euo pipefail

# Install Docker
apt-get update
apt-get install -y ca-certificates curl gnupg
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Create app directory
mkdir -p /opt/assistant
cat > /opt/assistant/Caddyfile <<'CADDYFILE'
# HTTP mode — when you point a domain at this IP, replace :80 with your domain
# and Caddy will automatically provision HTTPS via Let's Encrypt.
:80 {
  reverse_proxy app:3000
}
CADDYFILE

cat > /opt/assistant/docker-compose.yml <<'COMPOSE'
services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: assistant
      POSTGRES_PASSWORD: ${pw}
      POSTGRES_DB: personal_assistant
    volumes:
      - pgdata:/var/lib/postgresql/data

  app:
    image: ghcr.io/jasperalgemi/personal-assistant:latest
    restart: unless-stopped
    expose:
      - "3000"
    environment:
      DATABASE_URL: postgresql://assistant:${pw}@postgres:5432/personal_assistant
    depends_on:
      - postgres

  caddy:
    image: caddy:2-alpine
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /opt/assistant/Caddyfile:/etc/caddy/Caddyfile
      - caddy_data:/data
      - caddy_config:/config
    depends_on:
      - app

volumes:
  pgdata:
  caddy_data:
  caddy_config:
COMPOSE

cd /opt/assistant
docker compose up -d
`);
}
