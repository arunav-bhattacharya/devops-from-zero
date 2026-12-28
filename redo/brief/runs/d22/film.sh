#!/usr/bin/env bash
# film.sh OUT.log: runs film.cmds in a copy of labs/nailbox-release, saves the output, and removes all that it made.
# The computer is shared: the files of the copy use the ports of this lesson, and the log shows the ports of the page.
set -u
top=$(cd "$(dirname "$0")/../../../.." && pwd); d=$(mktemp -d)/nailbox-release; cp -R "$top/labs/nailbox-release" "$d"
cp "$d/Dockerfile" "$d/Dockerfile.right"; cp "$top/redo/brief/runs/d22/Dockerfile.stages" "$d"
sed -i '' s/internal:8022/internal:20220/ "$d/pip.conf.example" "$d/Dockerfile.arg"
python3 "$top/redo/tools/runbox.py" d22 "$d" "$top/redo/brief/runs/d22/${2:-film.cmds}" --names packages,registry,both,nailbox,orders-try --images nailbox --ports 8022,5001,8000 > "$1" 2>&1
# without the prefix of the test, the tables of trivy and docker are 8 characters too short: put them back
sed -i '' -E 's/^(│ nailbox:1\.[12] \(debian [0-9.]+\)) {12}/\1                    /' "$1"
docker volume rm -f dfz-d22-orders-try > /dev/null 2>&1
docker rm -f -v dfz-d22-packages dfz-d22-registry dfz-d22-nailbox > /dev/null 2>&1; docker buildx rm dfz-d22-both > /dev/null 2>&1
docker rmi -f $(docker images --format '{{.Repository}}:{{.Tag}}' | grep -E '^(dfz-d22-|localhost:20221/)') > /dev/null 2>&1
exit 0
