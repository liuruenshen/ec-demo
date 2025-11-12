FROM node:24-alpine AS base

WORKDIR /workspace
ENV NODE_ENV=production

COPY . /workspace

RUN apk add git
RUN npm install --global corepack@latest && \
  corepack enable && \
  corepack prepare pnpm --activate && \
  pnpm --version

RUN pnpm install --frozen-lockfile
RUN pnpm run build

FROM nginx:1.29.0-alpine AS final
ARG app_root=/usr/share/nginx/html

EXPOSE 80 443

WORKDIR "${app_root}"
ENV NODE_ENV=production

COPY --from=base /workspace/dist "${app_root}"

