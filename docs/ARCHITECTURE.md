# Architecture Overview

## System Design

```mermaid
graph TB
    Client[Web/Mobile Client] --> Nginx[Nginx Reverse Proxy]
    Nginx --> Web[Next.js Frontend]
    Nginx --> API[NestJS API]
    Nginx --> WS[WebSocket Gateway]
    API --> PG[(PostgreSQL + pgvector)]
    API --> Redis[(Redis Cache)]
    API --> MinIO[(MinIO Storage)]
    API --> Meili[(Meilisearch)]
    API --> Ollama[Ollama AI]
    WS --> Redis
    WS --> PG
```

## Data Flow

1. **Authentication**: JWT tokens (15min access + 7d refresh)
2. **API**: REST with versioning (`/api/v1/`)
3. **Realtime**: Socket.io WebSocket for chat & notifications
4. **AI**: Ollama local inference, RAG with pgvector
5. **Storage**: MinIO S3-compatible object storage
6. **Search**: Meilisearch full-text search
7. **Monitoring**: Prometheus metrics + Grafana dashboards

## Multi-Tenancy

- Each school is a tenant
- Data isolation at application level (tenantId/schoolId)
- Subdomain support ready

## Security Layers

- Helmet HTTP headers
- Rate limiting (100 req/min)
- JWT with rotation
- RBAC with 5 roles
- Zod validation
- CORS whitelist
- Audit logging
