# syntax=docker/dockerfile:1

FROM docker.io/oven/bun:1.5.0@sha256:01967713f1169462f5d7a800801b3371a1061262bb44b9425a9049cee5d8eed8 AS build
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

FROM cgr.dev/chainguard/nginx:latest@sha256:97b5c79c72a8c954fae7fd2b02579cd6717d6a0e26550a7fa623cc0127c87d39
COPY --from=build --chown=65532:65532 /app/dist /usr/share/nginx/html

USER 65532
EXPOSE 8080
