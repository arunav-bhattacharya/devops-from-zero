#!/usr/bin/env bash
# box.sh OUT.log: runs each box of the page in a copy of labs/nailbox-release, with the ports of this lesson, and cleans up.
set -u
top=$(cd "$(dirname "$0")/../../../.." && pwd); d=$(mktemp -d)/nailbox-release; cp -R "$top/labs/nailbox-release" "$d"
sed -i '' s/internal:8022/internal:20220/ "$d/pip.conf.example" "$d/Dockerfile.arg"
python3 "$top/redo/tools/runbox.py" d22 "$d" --page --names packages,registry,both,nailbox --images nailbox --ports 8022,5001,8000 > "$1" 2>&1
sed -i '' -E 's/^(│ nailbox:1\.[12] \(debian [0-9.]+\)) {12}/\1                    /' "$1"
docker rm -f -v dfz-d22-packages dfz-d22-registry dfz-d22-nailbox > /dev/null 2>&1; docker buildx rm dfz-d22-both > /dev/null 2>&1
docker rmi -f $(docker images --format '{{.Repository}}:{{.Tag}}' | grep -E '^(dfz-d22-|localhost:20221/)') > /dev/null 2>&1
exit 0
