#!/usr/bin/env bash
# The fresh check on the second Mac (18 cores): the film commands and the numbers that had no log. It works in a copy of labs/cloudbird-container.
#   1. five times the old image: how many of the 300 passes arrive      2. the restart counter with a restart rule: the old image and the new one, the same load
#   3. the memory at most, ten times 2.1      4. the sizes of the images there
P=dfz-d30-; n=${P}check; LOG=$PWD/redo/brief/runs/d30/check.log; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME"; export CLOUDBIRD=http://localhost:20304
cp -R labs/cloudbird-container "$W/lab"; cd "$W/lab" || exit 1
on() { docker rm -f $n >/dev/null 2>&1; docker run -d --name $n -m 512m --memory-swap 512m -p 20304:8080 "$@" >/dev/null; sleep 4; }
state() { docker inspect -f 'status {{.State.Status}}, exit {{.State.ExitCode}}, OOMKilled {{.State.OOMKilled}}, restarts {{.RestartCount}}' $n; }
peak() { docker exec $n sh -c 'echo peak $(($(cat /sys/fs/cgroup/memory.peak)/1048576)) MB'; }
{
docker build -q --label dfz=d30 -t ${P}cloudbird:2.0 . >/dev/null && docker build -q --label dfz=d30 -f steps/Dockerfile -t ${P}cloudbird:2.1 . >/dev/null || echo "BUILD FAILED"
echo "== 1. the old image, no restart rule, ./load.sh 300"
for i in 1 2 3 4 5; do on ${P}cloudbird:2.0; echo "$(./load.sh 300 | tr '\n' ',') $(state)"; echo "   last lines: $(docker logs --tail 2 $n | tr '\n' '|')"; done
echo "== 2. with --restart always, three times ./load.sh 300 after each other"
for t in 2.0 2.1; do on --restart always ${P}cloudbird:$t; for i in 1 2 3; do echo "$t: $(./load.sh 300 | tr '\n' ',')"; sleep 3; done; echo "$t: $(state)"; echo "$t: $(docker logs $n 2>&1 | grep -c listens) start lines in the log"; done
echo "== 3. 2.1, ten new containers, ./load.sh 300"
for i in $(seq 10); do on ${P}cloudbird:2.1; echo "$(./load.sh 300 | tr '\n' ',') $(state), $(peak)"; done
echo "== 4. sizes"; docker images ${P}cloudbird --format '{{.Tag}} {{.Size}}'
} >"$LOG" 2>&1
docker rm -f $n >/dev/null 2>&1; docker rmi ${P}cloudbird:2.0 ${P}cloudbird:2.1 >/dev/null 2>&1; docker image prune -f --filter label=dfz=d30 >/dev/null; rm -rf "$W"; cat "$LOG"
