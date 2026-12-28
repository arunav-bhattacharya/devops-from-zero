#!/bin/bash
# each box of the page, from the start to the end, in a copy of the lab. With no model on this computer, its lines say so
cd "$(dirname "$0")" || exit; R=$PWD; cd ../../../.. || exit
T=$(mktemp -d); cp -R labs/night-assistant "$T/"; export HOME=$T/home COMPOSE_PROJECT_NAME=dfz-d70; mkdir -p "$HOME"
trap 'cd "$T/night-assistant" && docker compose down -v --rmi local; rm -rf "$T"' EXIT
python3 redo/tools/runbox.py d70 "$T/night-assistant" --page --images night-assistant > "$R/boxes.log" 2>&1
