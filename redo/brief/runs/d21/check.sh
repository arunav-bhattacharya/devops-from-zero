#!/bin/bash
# The checker: the boxes of the page on the second Mac (a new Docker with the containerd image store), in a copy of the lab. Log: check.log
R=$PWD; W=$(mktemp -d)
{ docker info --format 'Docker {{.ServerVersion}}, store {{.Driver}}'; docker compose version; uv run --with pyte python redo/brief/runs/d21/run.py --page "$W"; } > "$R/redo/brief/runs/d21/check.log" 2>&1
cd "$W/nailbox-compose" && COMPOSE_PROJECT_NAME=dfz-d21 docker compose down -v --rmi local 2>/dev/null
docker ps -aq --filter name=dfz-d21 | xargs docker rm -fv 2>/dev/null; docker volume ls -q --filter name=dfz-d21 | xargs docker volume rm 2>/dev/null; rm -rf "$W"
