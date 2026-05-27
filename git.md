Voici les commandes à exécuter sur ta machine depuis le répertoire du projet :

```bash
# 1. Initialiser git
git init
git checkout -b main

# 2. Ajouter tous les fichiers
git add .

# 3. Premier commit
git commit -m "Initial commit: Don Bosco Connect - Monorepo NestJS/Next.js/Expo EdTech platform"

# 4. Ajouter le remote GitHub
git remote add origin https://github.com/HiTechTN/EduTech.git

# 5. Pousser sur GitHub
git push -u origin main
```

Si tu veux une commit message plus détaillée, en voici une :

```
feat: initial project scaffold

- Turborepo monorepo (pnpm workspaces)
- NestJS API (16 modules: auth, users, chat, AI, evaluations, etc.)
- Next.js 15 frontend with App Router (11 pages)
- Prisma schema (30+ models, PostgreSQL + pgvector)
- Docker infrastructure (Postgres, Redis, MinIO, Ollama, Meilisearch)
- Shared packages (types, utils, config, api-client, ui, eslint-config, tsconfig)
- Expo mobile scaffold (auth, dashboard screens)
- CI/CD pipeline (GitHub Actions)
- Documentation and deployment scripts
```

Le `.gitignore` est déjà en place avec `node_modules/`, `dist/`, `.next/`, `.env`, etc.