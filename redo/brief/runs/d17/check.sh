#!/bin/bash
# The checker: the boxes of the page on the second Mac (a new Docker with the containerd image store), in a copy of the lab. Log: check.log
R=$PWD; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME"; cp -R labs/nailbox-first "$W/"
{ docker info --format 'Docker {{.ServerVersion}}, store {{.Driver}}'; python3 redo/tools/runbox.py d17 "$W/nailbox-first" --page --names web,second,nailbox --ports 8080,8000,8081; } > "$R/redo/brief/runs/d17/check.log" 2>&1
docker ps -aq --filter name=dfz-d17- | xargs docker rm -fv 2>/dev/null; rm -rf "$W"
