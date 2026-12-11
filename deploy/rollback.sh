#!/usr/bin/env bash
# Go back to the previous image (zonaera:previous). Run manually, or by deploy.sh on failure.
set -euo pipefail
cd "$(dirname "$0")/.."

IMAGE=zonaera

docker image inspect "$IMAGE:previous" >/dev/null 2>&1 || { echo "ERROR: no image $IMAGE:previous"; exit 1; }

# Compose requires the build variable even with --no-build; a dummy value is safe.
export NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-unused}"

docker tag "$IMAGE:previous" "$IMAGE:latest"
docker compose up -d --no-build --force-recreate

for ((i = 0; i < 40; i++)); do
  status=$(docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' zonaera 2>/dev/null || echo missing)
  [ "$status" = healthy ] && { echo "Rollback OK: zonaera is healthy on the previous image."; exit 0; }
  sleep 3
done
echo "ERROR: container still not healthy after rollback; on the server: docker logs --tail 100 zonaera"
exit 1
