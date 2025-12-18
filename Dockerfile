# --- 1. Frontend Build (Node.js) ---
FROM node:18-alpine AS frontend-build
WORKDIR /app
RUN corepack enable

# Copiar package.json
COPY apps/lab-shell/package.json apps/lab-shell/
COPY apps/docs/package.json apps/docs/
COPY apps/wallet-manager/package.json apps/wallet-manager/

# Instalar dependencias
RUN pnpm -C apps/lab-shell install --frozen-lockfile || pnpm -C apps/lab-shell install
RUN pnpm -C apps/docs install --frozen-lockfile || pnpm -C apps/docs install
RUN pnpm -C apps/wallet-manager install --frozen-lockfile || pnpm -C apps/wallet-manager install

# Copiar código fuente
COPY apps/ apps/

# Construir
RUN pnpm -C apps/lab-shell build \
  && pnpm -C apps/docs build \
  && pnpm -C apps/wallet-manager build


# --- 2. Backend Build (Golang) ---
FROM golang:1.25-alpine AS backend-build
WORKDIR /app

COPY backend/go.mod ./
# Si existiera go.sum: COPY backend/go.sum ./
RUN go mod download

COPY backend/ .
RUN CGO_ENABLED=0 GOOS=linux go build -o server ./cmd/server


# --- 3. Runtime (Alpine) ---
FROM alpine:latest
WORKDIR /app
RUN apk --no-cache add ca-certificates

COPY --from=backend-build /app/server .

# Copiar Frontend compilado
COPY --from=frontend-build /app/apps/lab-shell/dist public
COPY --from=frontend-build /app/apps/docs/dist public/mfe/docs
COPY --from=frontend-build /app/apps/wallet-manager/dist public/mfe/wallet-manager

RUN mkdir -p ./public/docs

# Copiar Markdowns
COPY markdown/PUBLIC.md ./public/docs/PUBLIC.md
COPY markdown/PUBLIC_en.md ./public/docs/PUBLIC_en.md

# Script para mover assets (CSS y JS) al lugar correcto
RUN set -e; \
  for m in docs wallet-manager ; do \
  echo "Procesando MFE: $m"; \
  ASSETS_DIR="public/mfe/$m/assets"; \
  TARGET_DIR="public/mfe/$m"; \
  if [ -f $ASSETS_DIR/remoteEntry.js ]; then \
  cp -v $ASSETS_DIR/remoteEntry.js $TARGET_DIR/remoteEntry.js; \
  fi; \
  if ls $ASSETS_DIR/*.css >/dev/null 2>&1; then \
  cp -v $ASSETS_DIR/*.css $TARGET_DIR/; \
  fi; \
  done

ENV PORT=3000
ENV GIN_MODE=release
EXPOSE 3000

CMD ["./server"]