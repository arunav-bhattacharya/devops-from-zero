#!/bin/bash
# film.sh LABCOPY: each command of the film, in its order. The slow order is repeated until its time is near eight seconds
# (the computer is shared, so the time of one run is between 3 and 19 seconds: spread.log). film.log says how many runs were needed.
R="$PWD/redo/brief/runs/d57"; cd "$1" || exit 1
back() { sed -e 's/20570/8000/g; s/20571/16686/g; s/dfz-d57-//g'; }
c() { echo; echo "\$ $1"; c2=${1//localhost:8000/localhost:20570}; bash -c "${c2//localhost:16686/localhost:20571}" 2>&1 | back; }
t() { python3 "$R/trace.py" 20571 "$@"; }
ready() { for i in $(seq 40); do curl -s localhost:20570/ >/dev/null && break; sleep 1; done; sleep 4; curl -s -X POST localhost:20570/orders/1 >/dev/null; }
slow() { # fills, cleans, buys; again until the time fits
  for n in $(seq 25); do docker compose exec -T ticket python fill.py 40000 >/dev/null; curl -s -X POST localhost:20570/clean-up >/dev/null; sleep 1; curl -s -X POST localhost:20570/orders/4902 >/dev/null
    sleep 5; ms=$(docker compose logs --no-log-prefix ticket | grep '"4902"' | tail -1 | jq .ms); echo "[run $n: $ms ms]"; [ "$(echo "$ms > 7600 && $ms < 8400" | bc)" = 1 ] && return; done; }

echo "## the evening: no tracing yet"
cp compose.yaml keep.yaml; sed -i '' 's/command: opentelemetry-instrument /command: /' compose.yaml; docker compose up -d --build >/dev/null 2>&1; docker image prune -f --filter label=dfz=d57 >/dev/null; ready; slow
docker compose logs --no-log-prefix ticket price seat payment | grep '"4902"' | tail -40 | jq -c . > last.txt; echo "(the four lines of the last run)"; for e in "ticket sold" "price found" "seat found" "payment taken"; do grep "$e" last.txt | tail -1; done
c 'docker compose exec store redis-cli info commandstats | grep cmdstat_set:'

echo; echo "## start with tracing"
cp keep.yaml compose.yaml; docker compose down >/dev/null 2>&1
c 'docker compose up -d --build' | tail -22; ready
c 'docker compose ps --format "table {{.Service}}\t{{.Status}}"'
c 'curl -X POST localhost:8000/orders/4901'; sleep 7; t | tail -9
echo; echo "## the slow one"
c 'docker compose exec -T ticket python fill.py 40000'
c 'curl -X POST localhost:8000/clean-up'
c 'curl -X POST localhost:8000/orders/4902'; sleep 8; slow; sleep 7
t > all.txt; grep -B1 -A8 ' 8 spans' all.txt | tail -9
c 'docker compose logs --no-log-prefix ticket | tail -4'
echo; echo "## the repair: one worker"
c 'WORKERS=1 docker compose up -d ticket'; ready
c 'docker compose exec -T ticket python fill.py 40000'
c 'curl -X POST localhost:8000/clean-up'; sleep 1
c 'curl -X POST localhost:8000/orders/4902'; sleep 7; t | tail -9
sleep 30; c 'docker compose logs --no-log-prefix ticket | tail -4'
echo; echo "## the number travels"
c "curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' -X POST localhost:8000/orders/4903"; sleep 7; t 4bf92f3577b34da6a3ce929d0e0e4736
echo; echo "## one program drops the header"
c 'WITHOUT=requests docker compose up -d ticket'; ready; sleep 7; for s in ticket price seat payment; do t "" $s; done > before.txt
c 'curl -X POST localhost:8000/orders/4904'; sleep 7; for s in ticket price seat payment; do echo "-- traces of $s, the last one"; t "" $s | tail -4; done
