#!/usr/bin/env bash
# ============================================================
# setup.sh
# Don Bosco Connect - Complete Setup Script
# ============================================================
set -euo pipefail

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log()  { echo -e "${GREEN}[INFO]${NC}  $*"; }
warn() { echo -e "${YELLOW}[WARN]${NC}  $*"; }
err()  { echo -e "${RED}[ERREUR]${NC} $*"; exit 1; }

log "=== Don Bosco Connect - Setup ==="

command -v docker >/dev/null 2>&1 || err "Docker is required"
docker compose version >/dev/null 2>&1 || err "Docker Compose is required"
command -v pnpm >/dev/null 2>&1 || err "pnpm is required (npm install -g pnpm)"

if [ ! -f .env ]; then
  log "Creating .env from .env.example..."
  cp .env.example .env
  warn "Please edit .env with your secure passwords!"
fi

log "Installing dependencies..."
pnpm install

log "Generating Prisma client..."
pnpm --filter @donbosco/api prisma generate

log "Setting up Docker infrastructure..."
docker compose -f infrastructure/docker/docker-compose.yml up -d postgres redis minio

log "Waiting for database to be ready..."
sleep 10

log "Running database migrations..."
pnpm --filter @donbosco/api prisma db push

log "Seeding database..."
pnpm --filter @donbosco/api prisma:seed

log "Starting development environment..."
pnpm dev

log "✅ Setup complete!"
echo ""
echo "=============================================="
echo "  Don Bosco Connect is running!"
echo "=============================================="
echo "  Web:      http://localhost:3000"
echo "  API:      http://localhost:8000"
echo "  Docs:     http://localhost:8000/docs"
echo "  MinIO:    http://localhost:9001"
echo "  Mailpit:  http://localhost:8025"
echo "  Grafana:  http://localhost:3002"
echo "=============================================="
echo "  Admin:    admin@donbosco.tn / Admin123!"
echo "=============================================="
