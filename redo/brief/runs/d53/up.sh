#!/bin/bash
# Copies the lab and starts it, and leaves it there for the pictures. down.sh removes all.
. redo/brief/runs/d53/env.sh
mkdir -p "$COPY" && rsync -a --delete "$TOP/labs/campus/" "$COPY/" && cd "$COPY" || exit 1
docker compose up -d --build ${UP:-} 2>&1 | grep -vE '^#|Creating|Created|Starting|Waiting' | tail -15
docker compose ps --format '{{.Name}} {{.Status}}'
