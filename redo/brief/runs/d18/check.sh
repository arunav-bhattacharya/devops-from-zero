#!/bin/bash
# The boxes of the page, run again by the checker: each one in a copy of the lab. Log: check.log
R=$PWD; O=$R/redo/brief/runs/d18/check.log; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME"; cp -R labs/nailbox-price "$W/nailbox-price"
python3 redo/tools/runbox.py d18 "$W/nailbox-price" --page --names registry,server1,server2,server3,old --images nailbox --ports 8000,8001,8002,8003,5001 > "$O" 2>&1
docker ps -aq --filter name=dfz-d18- | xargs docker rm -fv 2>/dev/null; docker images --format '{{.Repository}}:{{.Tag}}' | grep -E '^(dfz-d18-|localhost:2018)' | xargs docker rmi -f 2>/dev/null; rm -rf "$W"
