#!/bin/bash
# The checker: the boxes and the task of the page, in a copy of the lab. Logs: boxes-check.log, task-check.log
R=$PWD; O=$R/redo/brief/runs/d14; W=$(mktemp -d); export UV_CACHE_DIR=${UV_CACHE_DIR:-$W/uv} DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')} HOME=$W/home PORT=20140 DOOR=dfz-d14-door BOX=dfz-d14-rehearsal; mkdir -p "$HOME"
cp -R labs/practice-desk-server "$W/"; python3 "$O/boxes.py"; cd "$W/practice-desk-server" || exit 1
python3 "$O/session.py" "$O/boxes.cmds" > "$O/boxes-check.log" 2>&1
python3 "$O/session.py" "$O/task.cmds" > "$O/task-check.log" 2>&1
./practice.sh stop; ./rehearse.sh stop; ./open-door.sh stop; rm -rf "$W"
