#!/usr/bin/env bash
# Runs ON THE SERVER, called by the CI/CD workflow (after git pull) or manually.
# Needs env NEXT_PUBLIC_SITE_URL and .env.production in the repo root (runtime secrets, created once by hand).
set -euo pipefail
cd "$(dirname "$0")/.."

IMAGE=zonaera
HEALTH_TIMEOUT=120
MIN_FREE_KB=$((3 * 1024 * 1024)) # 3 GB

[ -f .env.production ] || { echo "ERROR: .env.production not found in $(pwd)"; exit 1; }
[ -n "${NEXT_PUBLIC_SITE_URL:-}" ] || { echo "ERROR: NEXT_PUBLIC_SITE_URL is empty (set it in GitHub Variables)"; exit 1; }
export NEXT_PUBLIC_SITE_URL

# The server is shared: refuse to build when the Docker filesystem is nearly full.
DOCKER_ROOT=$(docker info --format '{{.DockerRootDir}}')
[ -d "$DOCKER_ROOT" ] || DOCKER_ROOT=/
FREE_KB=$(df -Pk "$DOCKER_ROOT" | awk 'NR==2 {print $4}')
if [ "$FREE_KB" -lt "$MIN_FREE_KB" ]; then
  echo "ERROR: only $((FREE_KB / 1024)) MB free on $DOCKER_ROOT, need at least $((MIN_FREE_KB / 1024)) MB. Free up space first."
  exit 1
fi

wait_healthy() {
  local i status
  for ((i = 0; i < HEALTH_TIMEOUT / 3; i++)); do
    status=$(docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' zonaera 2>/dev/null || echo missing)
    [ "$status" = healthy ] && return 0
    sleep 3
  done
  return 1
}

# Hold the running image through a temporary tag, not its ID: once the build moves :latest,
# the old image can disappear from the list (containerd image store) and `docker tag <ID>` fails.
OLD_ID=$(docker image inspect -f '{{.Id}}' "$IMAGE:latest" 2>/dev/null || true)
if [ -n "$OLD_ID" ]; then
  docker tag "$IMAGE:latest" "$IMAGE:pre-build"
fi

docker compose build

# Becomes the rollback point only if the build produced a different image.
NEW_ID=$(docker image inspect -f '{{.Id}}' "$IMAGE:latest")
if [ -n "$OLD_ID" ]; then
  if [ "$OLD_ID" != "$NEW_ID" ]; then
    docker tag "$IMAGE:pre-build" "$IMAGE:previous"
  fi
  docker rmi "$IMAGE:pre-build" >/dev/null
fi

if docker compose up -d && wait_healthy; then
  echo "Deploy OK: container zonaera is healthy."
  # Only dangling images of this app; other apps share this Docker daemon.
  docker image prune -f --filter label=app=zonaera >/dev/null
else
  # Container logs are deliberately not printed: Actions logs may be public. Check on the server.
  echo "ERROR: container zonaera not healthy within ${HEALTH_TIMEOUT}s. On the server: docker logs --tail 100 zonaera"
  if docker image inspect "$IMAGE:previous" >/dev/null 2>&1; then
    echo "Rolling back to $IMAGE:previous ..."
    bash deploy/rollback.sh || true
  fi
  exit 1
fi
