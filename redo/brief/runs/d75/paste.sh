#!/bin/bash
# The log comes to its place only at the end: a second m2.sh of this lesson copies the old log over an open one, and then the new lines are lost.
cd "$(dirname "$0")"; L=$(mktemp); python3 -u paste.py > "$L" 2>&1; docker image prune -f --filter label=dfz=d75 > /dev/null; docker ps -a --format '{{.Names}}' | grep dfz-d75p >> "$L"; docker volume ls -q | grep dfz-d75p >> "$L"; cp "$L" paste.log; rm "$L"
