#!/usr/bin/env bash
# ============================================================
# backup.sh
# Database and storage backup script
# ============================================================
set -euo pipefail

BACKUP_DIR="./backups/$(date +%Y-%m-%d_%H-%M-%S)"
mkdir -p "$BACKUP_DIR"

echo "Backing up PostgreSQL..."
docker compose exec -T postgres pg_dump -U donbosco donbosco > "$BACKUP_DIR/database.sql"
gzip "$BACKUP_DIR/database.sql"

echo "Backup complete: $BACKUP_DIR"
echo "To restore: cat $BACKUP_DIR/database.sql.gz | gunzip | docker compose exec -T postgres psql -U donbosco donbosco"
