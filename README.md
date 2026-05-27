# Don Bosco Connect

Plateforme SaaS EdTech open source moderne — Communication scolaire, collaboration, IA et analytics.

## 🚀 Stack Technique

| Composant | Technologie |
|-----------|-------------|
| **Frontend** | Next.js 15, React 19, TypeScript, TailwindCSS, shadcn/ui |
| **Backend** | NestJS, Prisma ORM, PostgreSQL, Redis, Socket.io |
| **Mobile** | Expo, React Native, NativeWind (scaffold) |
| **IA** | Ollama, Qwen 2.5, DeepSeek, Nomic Embed |
| **Infra** | Docker, Docker Compose, Nginx, Turborepo |
| **Monitoring** | Prometheus, Grafana, Loki |
| **Storage** | MinIO (S3-compatible) |
| **Search** | Meilisearch |
| **Email** | Mailpit (dev), Postal (prod) |

## 📋 Prérequis

- Node.js >= 20
- pnpm >= 9
- Docker & Docker Compose
- Git

## 🛠 Installation Rapide

```bash
# 1. Cloner le projet
git clone https://github.com/your-org/don-bosco-connect.git
cd don-bosco-connect

# 2. Copier et configurer l'environnement
cp .env.example .env
# Éditer .env avec vos mots de passe sécurisés

# 3. Lancer le setup
chmod +x infrastructure/scripts/setup.sh
./infrastructure/scripts/setup.sh
```

## 🐳 Déploiement Docker (Production)

```bash
# Tout en un
chmod +x infrastructure/scripts/deploy.sh
./infrastructure/scripts/deploy.sh

# Ou manuellement:
docker compose -f infrastructure/docker/docker-compose.yml build
docker compose -f infrastructure/docker/docker-compose.yml up -d
docker compose -f infrastructure/docker/docker-compose.yml exec api pnpm prisma db push
docker compose -f infrastructure/docker/docker-compose.yml exec api pnpm prisma:seed
```

## 📁 Structure du Projet

```
don-bosco-connect/
├── apps/
│   ├── api/          # NestJS Backend
│   ├── web/          # Next.js Frontend
│   └── mobile/       # Expo Mobile App (scaffold)
├── packages/
│   ├── ui/           # Design System & Components
│   ├── types/        # Shared TypeScript types
│   ├── utils/        # Shared utilities
│   ├── config/       # Shared configuration
│   ├── api-client/   # API client (axios)
│   ├── tsconfig/     # Shared TypeScript configs
│   └── eslint-config/# Shared ESLint config
├── infrastructure/
│   ├── docker/       # Docker Compose & configs
│   ├── monitoring/   # Prometheus, Grafana, Loki
│   └── scripts/      # Setup, deploy, backup
├── docs/             # Documentation
└── ai/               # AI model configs
```

## 🔐 Comptes par défaut

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Super Admin | admin@donbosco.tn | Admin123! |
| Professeur | ahmed.hamdi@donbosco.tn | Admin123! |
| Élève | eleve1@donbosco.tn | Admin123! |
| Parent | parent1@donbosco.tn | Admin123! |

## 🌐 Accès aux Services

| Service | URL | Port |
|---------|-----|------|
| Web App | http://localhost:3000 | 3000 |
| API | http://localhost:8000 | 8000 |
| API Docs (Swagger) | http://localhost:8000/docs | 8000 |
| MinIO Console | http://localhost:9001 | 9001 |
| Mailpit | http://localhost:8025 | 8025 |
| Grafana | http://localhost:3002 | 3002 |
| Prometheus | http://localhost:9090 | 9090 |
| Meilisearch | http://localhost:7700 | 7700 |
| OpenWebUI | http://localhost:3001 | 3001 |

## 🧪 Tests

```bash
# Unit tests
pnpm test

# E2E tests
pnpm --filter @donbosco/api test:e2e
```

## 🤖 IA Open Source

L'IA est 100% locale avec Ollama :
- **Qwen 2.5 7B** — Chat et génération de contenu
- **DeepSeek R1 1.5B** — Alternative légère
- **Nomic Embed Text** — Embeddings RAG

```bash
# Pull AI models
docker compose -f infrastructure/docker/docker-compose.yml exec ollama ollama pull qwen2.5:7b-instruct
```

## 📊 Monitoring

- **Grafana** — Dashboards analytics
- **Prometheus** — Metrics collection
- **Loki** — Log aggregation
- **Health endpoint** — `GET /api/v1/health`

## 🔒 Sécurité

- JWT Access + Refresh tokens
- RBAC (Super Admin, School Admin, Teacher, Student, Parent)
- Rate limiting (ThrottlerModule)
- Helmet security headers
- CORS configuré
- Validation Zod + class-validator
- Soft delete sur les données sensibles
- Audit logs
- MFA prêt

## 📝 Licence

MIT License - Open Source

## 🤝 Contribution

Voir [CONTRIBUTING.md](./docs/CONTRIBUTING.md)
