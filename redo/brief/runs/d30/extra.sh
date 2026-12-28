#!/usr/bin/env bash
# The facts that only the page has. Needs the images cloudbird:2.0 and cloudbird:2.1 of the film (here with the prefix dfz-d30-) and a copy of the lab.
A=dfz-d30-cloudbird:2.0; B=dfz-d30-cloudbird:2.1; n=dfz-d30-extra; export CLOUDBIRD=http://localhost:20303
on() { docker rm -f $n >/dev/null 2>&1; docker run -d --name $n -p 20303:8080 "$@" >/dev/null; sleep 4; }
state() { docker inspect -f '{{.State.Status}} exit {{.State.ExitCode}} oom {{.State.OOMKilled}} restarts {{.RestartCount}}' $n; }
mem() { docker exec $n sh -c 'echo now $(($(cat /sys/fs/cgroup/memory.current)/1048576)) peak $(($(cat /sys/fs/cgroup/memory.peak)/1048576)) swap-peak $(($(cat /sys/fs/cgroup/memory.swap.peak)/1048576)); grep -E "^(anon|file) " /sys/fs/cgroup/memory.stat' 2>/dev/null; }
echo "== 1. ten times the same load on 2.1, then 1000 passes"
for i in $(seq 10); do on -m 512m --memory-swap 512m $B; ./load.sh 300; echo "$(state) $(mem | tr '\n' ' ')"; done
on -m 512m --memory-swap 512m $B; ./load.sh 1000; state; mem
echo "== 2. five times the old image"
for i in 1 2 3 4 5; do on -m 512m --memory-swap 512m $A; ./load.sh 300; state; done
echo "== 3. the old image with no --memory-swap"
on -m 512m $A; ./load.sh 300; state; mem
echo "== 4. a limit of 256 MB with 75, 60, 50 and 25 percent, three times"
for p in 75 60 50 25; do for i in 1 2 3; do on -m 256m --memory-swap 256m $B java -XX:MaxRAMPercentage=$p -cp 'lib/*' cloudbird.App; echo "$p percent: $(./load.sh 300 | tr '\n' ',') $(state) $(mem | head -1)"; done; done
echo "== 5. a new start hides the proof"
on --restart always -m 512m --memory-swap 512m $A; t=$(date +%s); while [ "$(docker inspect -f '{{.RestartCount}}' $n)" = 0 ]; do ./load.sh 80 >/dev/null; done; sleep 4; curl -s -o /dev/null $CLOUDBIRD/pass; state
docker logs --tail 4 $n
docker events --since $t --until $(($(date +%s)+1)) --filter container=$n --format '{{.Action}} {{.Actor.Attributes.exitCode}}'
echo "== 6. what Java sees: with the limit, and with no limit"
docker run --rm -m 512m $A java -XshowSettings:system -version 2>&1 | grep -iE 'provider|memory limit|cpu'
docker run --rm $A java -XX:+PrintFlagsFinal -version 2>/dev/null | grep -E ' MaxHeapSize'
docker run --rm -m 512m $A cat /sys/fs/cgroup/memory.max
docker run --rm -m 512m $A java -XX:+PrintFlagsFinal -version 2>/dev/null | grep -E ' MaxHeapSize| MaxRAMPercentage| UseSerialGC| UseG1GC'
echo "== 7. OutOfMemoryError: the app lives on, or it stops"
on -m 512m --memory-swap 512m $B java -Xmx30m -cp 'lib/*' cloudbird.App; ./load.sh 60; state
on -m 512m --memory-swap 512m $B java -Xmx30m -XX:+ExitOnOutOfMemoryError -cp 'lib/*' cloudbird.App; ./load.sh 60; state; docker logs --tail 3 $n
echo "== 8. a normal stop"
on -m 512m $B; docker stop $n >/dev/null; state
echo "== 9. JDK and JRE"
docker run --rm $A which javac; docker run --rm $B which javac || echo "no javac in 2.1"; docker run --rm $B id -u; docker run --rm $A ls /src; docker run --rm $B ls -R /app
docker images dfz-d30-cloudbird --format '{{.Tag}} {{.Size}}'; docker images eclipse-temurin --format '{{.Tag}} {{.Size}}'
docker rm -f $n >/dev/null
