# Contribution Guide

## Setup

```bash
pnpm install
pnpm --filter @donbosco/api prisma generate
pnpm dev
```

## Branches

- `main` — Production
- `develop` — Development
- `feature/*` — New features
- `fix/*` — Bug fixes
- `release/*` — Release preparation

## Commit Convention

```
type(scope): description

Types: feat, fix, chore, docs, style, refactor, test, ci
Scopes: api, web, mobile, ui, types, infra, ai
```

## Code Standards

- TypeScript strict mode
- ESLint + Prettier
- Tests minimum 80% coverage
- No `any` types
- Clean Architecture principles
- SOLID principles

## PR Process

1. Create feature branch from `develop`
2. Write tests
3. Run `pnpm lint` and `pnpm typecheck`
4. Create PR to `develop`
5. Require 1 review
6. Squash merge
