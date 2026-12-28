#!/usr/bin/env bash
# The memory of the container (cgroup, memory.current, in MB) after each 8 boarding passes, 8 at the same time. (memory-one-by-one.log: the same with one pass at a time.) For the figure of the page.
# Then the memory of Java by its parts (native memory tracking), and the log of the garbage collector.
n=dfz-d30-mem; U=http://localhost:20302/pass; CP=(-cp 'app/build/install/app/lib/*' cloudbird.App)
go() { docker rm -f $n >/dev/null 2>&1; docker run -d --name $n -m 512m --memory-swap 512m -p 20302:8080 dfz-d30-cloudbird:2.0 java "$@" "${CP[@]}" >/dev/null; sleep 4; }
curve() { go "$1"; printf '%s:' "$1"; for i in $(seq 0 8 160); do
    m=$(docker exec $n cat /sys/fs/cgroup/memory.current 2>/dev/null) || { printf ' stopped before %s passes, %s\n' $i "$(docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' $n)"; return; }
    printf ' %s=%s' $i $((m/1048576)); for k in 1 2 3 4 5 6 7 8; do curl -s -o /dev/null $U & done; wait; done; echo; }
for r in 1 2 3; do curve -Xmx1g; curve -XX:MaxRAMPercentage=75; done; curve -XX:MaxRAMPercentage=25
echo "== the parts of the memory, with 75 percent, after 300 passes"
go -XX:MaxRAMPercentage=75 -XX:NativeMemoryTracking=summary; CLOUDBIRD=http://localhost:20302 ./load.sh 300
docker exec $n jcmd 1 VM.native_memory summary scale=MB | grep -E '^Total|^ *- +[A-Za-z]|committed' 
docker exec $n sh -c 'echo now $(cat /sys/fs/cgroup/memory.current) peak $(cat /sys/fs/cgroup/memory.peak)'
for o in -Xmx1g -XX:MaxRAMPercentage=75; do echo "== the garbage collector with $o"; go $o -Xlog:gc; CLOUDBIRD=http://localhost:20302 ./load.sh 100; docker logs $n 2>&1 | grep '\[gc' | tail -6; docker logs $n 2>&1 | grep -c 'Pause Full'; done
docker rm -f $n >/dev/null
