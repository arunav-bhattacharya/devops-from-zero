#!/bin/bash
# the assistant with the running containers (--live). It needs Ollama, so it runs on the Mac with the model
cd "$(dirname "$0")" || exit; R=$PWD; cd ../../../../labs/night-assistant || exit; export COMPOSE_PROJECT_NAME=dfz-d70
trap 'docker compose down -v --rmi local' EXIT
{ docker compose up -d --build 2>&1 | grep -E "Error|Pulling|Started"; sleep 170; time ./count.sh
for i in 1 2 3; do python3 assistant.py checked.txt "The shop saves no orders. Why?" --check --all --live; done; } > "$R/live.log" 2>&1
