FROM node:20-alpine AS builder

RUN apk add --no-cache libc6-compat python3 make g++
RUN npm install -g pnpm@9.15.4

WORKDIR /app

COPY pnpm-lock.yaml pnpm-workspace.yaml package.json turbo.json ./
COPY apps/api/package.json ./apps/api/package.json
COPY packages/ ./packages

RUN pnpm install --frozen-lockfile

COPY apps/api/ ./apps/api
COPY packages/ ./packages

RUN pnpm --filter @donbosco/api prisma generate
RUN pnpm --filter @donbosco/api build

FROM node:20-alpine AS runner

RUN npm install -g pnpm@9.15.4

WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nestjs

COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/prisma ./prisma
COPY --from=builder /app/apps/api/package.json ./package.json
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/pnpm-workspace.yaml ./pnpm-workspace.yaml

RUN pnpm install --frozen-lockfile --prod

RUN pnpm prisma generate

USER nestjs

EXPOSE 8000

CMD ["node", "dist/main"]
