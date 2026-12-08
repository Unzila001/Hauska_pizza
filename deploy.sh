#!/usr/bin/env bash
set -euo pipefail

# Update and launch the Hauska Pizza app container on a Linux Docker host.
# This keeps the existing host MariaDB and Apache setup in place.

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IMAGE_NAME="${IMAGE_NAME:-hauska-pizza:latest}"
CONTAINER_NAME="${CONTAINER_NAME:-hauska-pizza-app}"
ENV_FILE="${ENV_FILE:-$REPO_ROOT/api/.env}"
UPLOADS_DIR="${UPLOADS_DIR:-$REPO_ROOT/api/uploads}"

if [ "$(id -u)" -eq 0 ]; then
  echo "Run this script as the normal deployment user, not as root." >&2
  exit 1
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is not installed. Install Docker Engine first." >&2
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "Cannot access Docker. Re-login after adding your user to the docker group." >&2
  exit 1
fi

if [ ! -f "$ENV_FILE" ]; then
  echo "Missing environment file: $ENV_FILE" >&2
  exit 1
fi

APP_PORT="${APP_PORT:-$(grep -E '^PORT=' "$ENV_FILE" | head -n1 | cut -d= -f2- || true)}"
APP_PORT="${APP_PORT:-3000}"

if [ "${SKIP_PULL:-0}" != "1" ] && [ -d "$REPO_ROOT/.git" ]; then
  echo "==> Pulling latest source"
  git -C "$REPO_ROOT" pull --ff-only
fi

if [ -z "${VITE_SITE_URL:-}" ]; then
  VITE_SITE_URL="$(
    grep -E '^CORS_ORIGIN=' "$ENV_FILE" \
      | head -n1 \
      | cut -d= -f2- \
      | cut -d, -f1 \
      || true
  )"
fi

mkdir -p "$UPLOADS_DIR"
PUBLIC_API_URL="${PUBLIC_API_URL:-$VITE_SITE_URL}"

echo "==> Building $IMAGE_NAME"
BUILD_ARGS=()
if [ -n "$VITE_SITE_URL" ]; then
  BUILD_ARGS+=(--build-arg "VITE_SITE_URL=$VITE_SITE_URL")
fi
docker build "${BUILD_ARGS[@]}" -t "$IMAGE_NAME" "$REPO_ROOT"

if systemctl cat hauska-pizza.service >/dev/null 2>&1; then
  if systemctl is-enabled --quiet hauska-pizza.service 2>/dev/null ||
    systemctl is-active --quiet hauska-pizza.service 2>/dev/null; then
    echo "==> Stopping old systemd service"
    sudo systemctl disable --now hauska-pizza.service
  fi
fi

echo "==> Replacing container $CONTAINER_NAME"
docker rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true

PUBLIC_ENV_ARGS=()
if [ -n "$PUBLIC_API_URL" ]; then
  PUBLIC_ENV_ARGS+=(-e "PUBLIC_API_URL=$PUBLIC_API_URL")
fi

echo "==> Starting container"
docker run -d \
  --name "$CONTAINER_NAME" \
  --restart unless-stopped \
  --network host \
  --env-file "$ENV_FILE" \
  "${PUBLIC_ENV_ARGS[@]}" \
  -v "$UPLOADS_DIR:/app/uploads" \
  "$IMAGE_NAME"

HEALTH_URL="http://127.0.0.1:${APP_PORT}/api/v1/health"
echo "==> Waiting for $HEALTH_URL"
for attempt in $(seq 1 30); do
  if curl -fsS "$HEALTH_URL" >/dev/null 2>&1; then
    echo "==> Deployment is healthy"
    break
  fi

  if [ "$attempt" -eq 30 ]; then
    echo "Health check failed. Recent container logs:" >&2
    docker logs --tail 100 "$CONTAINER_NAME" >&2 || true
    exit 1
  fi

  sleep 2
done

echo "==> Running container: $CONTAINER_NAME"
if [ -n "$VITE_SITE_URL" ]; then
  echo "    URL: $VITE_SITE_URL"
fi
echo "    API: http://127.0.0.1:${APP_PORT}/api/v1"
