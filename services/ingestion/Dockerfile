FROM node:22-alpine AS base
RUN corepack enable pnpm

FROM base AS builder
WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages/shared/package.json packages/shared/
COPY packages/db/package.json packages/db/
COPY services/ingestion/package.json services/ingestion/
RUN pnpm install --frozen-lockfile

COPY packages/shared packages/shared
COPY packages/db packages/db
COPY services/ingestion services/ingestion
COPY tsconfig.base.json .
RUN pnpm --filter @assemblr/shared build && \
    pnpm --filter @assemblr/db build && \
    pnpm --filter @assemblr/ingestion build

FROM base AS runner
WORKDIR /app
COPY --from=builder /app/node_modules node_modules
COPY --from=builder /app/packages packages
COPY --from=builder /app/services/ingestion services/ingestion
ENV NODE_ENV=production
EXPOSE 3001
CMD ["node", "services/ingestion/dist/index.js"]
