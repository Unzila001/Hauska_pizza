# syntax=docker/dockerfile:1.7

# Build the React frontend
FROM node:22-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
ARG VITE_SITE_URL
RUN if [ -n "$VITE_SITE_URL" ]; then export VITE_SITE_URL="$VITE_SITE_URL"; fi && npm run build

# Production image: API + static frontend
FROM node:22-alpine AS api
WORKDIR /app
ENV NODE_ENV=production

COPY api/package.json api/package-lock.json ./
RUN npm ci --omit=dev
COPY api/ ./
COPY --from=frontend-build /app/frontend/dist ./public

RUN mkdir -p /app/uploads && chown -R node:node /app
USER node

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --retries=6 CMD wget -qO- http://127.0.0.1:3000/api/v1/health || exit 1

CMD ["node", "server.js"]
