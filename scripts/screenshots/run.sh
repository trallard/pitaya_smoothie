#!/usr/bin/env bash
# Retakes the README screenshots in a container. Needs Docker (or Colima) running.
set -euo pipefail
cd "$(dirname "$0")/../.."

docker build --tag pitaya-screenshots scripts/screenshots

# No network, and the repository is read-only apart from the output folder
docker run --rm --init --network none --ipc=host \
  --user "$(id -u):$(id -g)" --env HOME=/tmp \
  --volume "$PWD/package.json:/repo/package.json:ro" \
  --volume "$PWD/themes:/repo/themes:ro" \
  --volume "$PWD/demo-scripts:/repo/demo-scripts:ro" \
  --volume "$PWD/images/demos:/out" \
  pitaya-screenshots
