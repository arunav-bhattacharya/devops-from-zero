#!/bin/bash
# The checker: the boxes of the page on the second Mac (a new Docker with the containerd image store), in a copy of the lab. Log: check.log
R=$PWD; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME"; cp -R labs/nailbox "$W/"
{ docker info --format 'Docker {{.ServerVersion}}, store {{.Driver}}'; python3 redo/brief/runs/d20/boxes.py "$W/nailbox"; python3 redo/brief/runs/d20/run.py redo/brief/runs/d20/check.cmds "$W/nailbox"; } > "$R/redo/brief/runs/d20/check.log" 2>&1
docker ps -aq --filter name=dfz-d20- | xargs docker rm -fv 2>/dev/null; docker volume ls -q --filter name=dfz-d20- | xargs docker volume rm 2>/dev/null; docker network ls -q --filter name=dfz-d20- | xargs docker network rm 2>/dev/null
docker images --format '{{.Repository}}:{{.Tag}}' | grep '^dfz-d20-' | xargs docker rmi -f 2>/dev/null; rm -rf "$W"
