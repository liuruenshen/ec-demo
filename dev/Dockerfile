FROM node:24-alpine AS base

WORKDIR /workspace
ENV NODE_ENV=production
ENV CI=true

COPY . /workspace

RUN apk add git
RUN npm install --global corepack@latest && \
  corepack enable && \
  corepack prepare pnpm --activate && \
  pnpm --version

RUN pnpm install --frozen-lockfile && \
  pnpm run build && \
  cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/ && \
  mkdir -p /app/src/data && \
  mkdir -p /app/public/data

FROM node:24-alpine AS final

WORKDIR /app

COPY --from=base /workspace/.next/standalone /app
COPY --from=base /workspace/src/data /app/src/data

CMD ["node", "/app/server.js"]
