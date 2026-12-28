#!/bin/bash
# The checker: a first build with no cached step (for the time of WORKDIR), then the boxes of the page in a copy of the labs. Logs: check-first.log, check-boxes.log
R=$PWD; O=$R/redo/brief/runs/d19; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME" "$W/labs"; cp -R labs/nailbox-build labs/nailbox "$W/labs/"; cd "$W/labs/nailbox-build"
for n in 1 2 3; do docker build --no-cache --progress=plain -f Dockerfile.slow -t dfz-d19-first:1 . 2>&1 | grep -E '^#[0-9]+ (\[[0-9]/4\]|DONE|CACHED)'; echo --; done > "$O/check-first.log"
cd "$R"; python3 redo/tools/runbox.py d19 "$W/labs/nailbox-build" --page --names nailbox --images nailbox --ports 8000 > "$O/check-boxes.log" 2>&1
docker ps -aq --filter name=dfz-d19- | xargs docker rm -fv 2>/dev/null; docker images --format '{{.Repository}}:{{.Tag}}' | grep '^dfz-d19-' | xargs docker rmi -f 2>/dev/null; rm -rf "$W"
