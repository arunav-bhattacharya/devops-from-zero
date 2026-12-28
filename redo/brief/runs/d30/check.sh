#!/usr/bin/env bash
# The fresh check on the second Mac (18 cores): the film commands and the numbers that had no log. It works in a copy of labs/cloudbird-container.
#   1. five times the old image: how many of the 300 passes arrive      2. the restart counter with a restart rule: the old image and the new one, the same load
#   3. the memory at most, ten times 2.1      4. the sizes of the images there
P=dfz-d30-chk-; n=${P}app; LOG=$PWD/redo/brief/runs/d30/check.log; W=$(mktemp -d); export HOME=$W/home; mkdir -p "$HOME"; export CLOUDBIRD=http://localhost:20304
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
echo "== 5. the largest heap of an image with its own start line"
for t in 2.0 2.1; do echo "$t, java -version in the image: $(docker run --rm -m 512m ${P}cloudbird:$t java -XX:+PrintFlagsFinal -version 2>/dev/null | grep ' MaxHeapSize')"
docker rm -f $n >/dev/null 2>&1; docker run -d --name $n -m 512m -e JAVA_TOOL_OPTIONS=-XX:+PrintFlagsFinal ${P}cloudbird:$t >/dev/null; sleep 4; echo "$t, its own start line:         $(docker logs $n 2>/dev/null | grep ' MaxHeapSize')"; done
echo "== 6. a heap of 30 MB, ./load.sh 60"; on ${P}cloudbird:2.1 java -Xmx30m -cp 'lib/*' cloudbird.App; ./load.sh 60; state
echo "== 7. the memory in use at most with no option (25 percent)"; on ${P}cloudbird:2.0 java -cp 'app/build/install/app/lib/*' cloudbird.App; ./load.sh 300; peak
echo "== 8. signal 15 and signal 9 on a container that runs, no memory problem"
for t in 2.0 2.1; do for c in stop kill; do on ${P}cloudbird:$t; echo "$t: docker $c, $( { /usr/bin/time -p docker $c $n >/dev/null; } 2>&1 | head -1), $(state); $(docker ps -a --filter name=$n --format '{{.Status}}'); last line: $(docker logs --tail 1 $n)"; done; done
echo "== 4. sizes"; docker images ${P}cloudbird --format '{{.Tag}} {{.Size}}'
} >"$LOG" 2>&1
docker rm -f $n >/dev/null 2>&1; docker rmi ${P}cloudbird:2.0 ${P}cloudbird:2.1 >/dev/null 2>&1; docker image prune -f --filter label=dfz=d30 >/dev/null; rm -rf "$W"; cat "$LOG"
