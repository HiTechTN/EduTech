# Deployment Guide

## Option 1: Self-Hosted (VPS)

### Requirements
- Ubuntu 22.04+
- Docker & Docker Compose
- 4GB RAM minimum (8GB recommended for AI)
- Domain name with DNS

### Steps

```bash
# 1. Clone and configure
git clone https://github.com/your-org/don-bosco-connect.git
cd don-bosco-connect
cp .env.example .env
# Edit .env with production values

# 2. Setup SSL certificates
mkdir -p infrastructure/docker/nginx/ssl
# Copy your certificates to infrastructure/docker/nginx/ssl/
# cert.pem and key.pem

# 3. Deploy
export NODE_ENV=production
docker compose -f infrastructure/docker/docker-compose.yml build
docker compose -f infrastructure/docker/docker-compose.yml up -d
docker compose -f infrastructure/docker/docker-compose.yml exec api pnpm prisma db push
docker compose -f infrastructure/docker/docker-compose.yml exec api pnpm prisma:seed
```

## Option 2: Railway/Render/Fly.io

### Frontend (Vercel/Netlify)
- Connect GitHub repo
- Root directory: `apps/web`
- Build: `pnpm build`
- Output: `.next`
- Environment variables:
  - `NEXT_PUBLIC_API_URL`
  - `NEXT_PUBLIC_WS_URL`

### Backend (Railway/Render)
- Root directory: `apps/api`
- Build: `pnpm build`
- Start: `node dist/main`
- Environment variables:
  - `DATABASE_URL` (Neon/Supabase)
  - `JWT_SECRET`
  - `REDIS_URL` (Redis Cloud free)

## Option 3: Fully Free

| Service | Free Tier |
|---------|-----------|
| Frontend | Vercel Free / Netlify Free |
| Backend | Railway Free / Render Free |
| Database | Supabase Free / Neon Free |
| Cache | Redis Cloud 30MB |
| Storage | MinIO self-hosted (2GB) |
| AI | Ollama local (CPU) |
| Monitoring | Grafana Cloud Free |
