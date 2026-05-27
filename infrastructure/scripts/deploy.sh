#!/usr/bin/env bash
# ============================================================
# deploy.sh
# Production deployment script for Don Bosco Connect
# ============================================================
set -euo pipefail

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log()  { echo -e "${GREEN}[INFO]${NC} $*"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $*"; }
err()  { echo -e "${RED}[ERREUR]${NC} $*"; exit 1; }

if [ ! -f .env ]; then
  err "No .env file found. Create one from .env.example"
fi

log "Setting up production environment..."
export NODE_ENV=production

log "Building and starting services..."
docker compose -f infrastructure/docker/docker-compose.yml build
docker compose -f infrastructure/docker/docker-compose.yml up -d

log "Waiting for services to be healthy..."
sleep 15

log "Running database migrations..."
docker compose -f infrastructure/docker/docker-compose.yml exec api pnpm prisma db push

log "Seeding database..."
docker compose -f infrastructure/docker/docker-compose.yml exec api pnpm prisma:seed

log "✅ Deployment complete!"
echo ""
echo "=============================================="
echo "  Don Bosco Connect deployed!"
echo "=============================================="
echo "  Access:    http://localhost"
echo "  Grafana:   http://localhost:3002"
echo "  MinIO:     http://localhost:9001"
echo "  Mailpit:   http://localhost:8025"
echo "=============================================="
