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

RUN pnpm install --frozen-lockfile && pnpm run build

CMD ["pnpm", "run", "start"]
