#!/bin/bash
# all.sh: all measurements of the lesson, and then each box of the page. Logs: where, film, next, more, boxes
. "$(dirname "$0")/lib.sh" lab 20770
Q="$R/${OUT:-m2}"; mkdir -p "$Q"      # OUT: the folder of the logs, one for each computer
{ echo "$(sysctl -n hw.ncpu) cores; Docker: $(docker info --format '{{.NCPU}} processors, {{.MemTotal}} bytes')"; date -u; uptime; } > "$Q/where.log"
O="$T/out"; mkdir -p "$O"; chmod 777 "$O"; docker compose --profile load pull -q k6 >/dev/null 2>&1
stats() { docker stats --no-stream --format '{{.Name}} {{.CPUPerc}} {{.MemUsage}}' | grep dfz-d77 | sed "s/$P-//"; }
look() { sleep "$1"; echo "[look after $1 s]"; curl -s -m 5 $S/line; stats; [ -n "$2" ] && docker compose exec -T db psql -f /lines.sql; }
# the computer has other heavy work: begin a run only when ten single requests in a row are quick (2 minutes of tries at most)
calm() { for t in $(seq 40); do slow=0; for i in 1 2 3 4 5 6 7 8 9 10; do x=$(curl -s -m 9 -o /dev/null -w '%{time_total}' -d $((15000 + i)) $S/swap); [ "$(echo "$x > 0.26" | bc)" = 1 ] && { slow=1; break; }; done; [ $slow = 0 ] && { echo "calm after try $t"; return; }; sleep 1; done; echo "NOT CALM"; }
crowd() { calm; r=$1; shift; docker compose run --rm -T -v "$O:/out" k6 run --quiet --out csv=/out/$r.csv -e RATE=$r "$@" /load/crowd.js 2>&1 | grep -v 'Container\|^ *$'; echo "exit ${PIPESTATUS[0]}"; echo "load of this Mac: $(uptime | sed 's/.*averages*: //')"; }
{ docker compose up -d --build --wait 2>&1 | tail -4; docker image ls | grep -E 'k6|d77'
  for i in 1 2 3; do curl -s -w '%{time_total} s\n' -d 4711 $S/swap; done; curl -s $S/line; docker compose exec -T db psql -c "SELECT * FROM ticket WHERE number IN (4711, 4712)" -c "SHOW max_connections"
  echo "## guest"; calm; k6 run --quiet /load/guest.js; echo "exit $?"
  echo "## polite 10"; calm; ( look 15 x ) & docker compose run --rm -T -v "$O:/out" k6 run --quiet --out csv=/out/polite.csv --vus 10 --duration 30s /load/guest.js 2>&1; echo "exit $?"; wait
  for r in 1 10 18 20; do echo "## v1 crowd $r"; crowd $r; done
  for n in 1 2 3; do echo "## v1 crowd 33, run $n"; calm; ( look 20 x ) & crowd 33; wait; python3 "$R/series.py" "$O/33.csv" "v1 33" ; done; } > "$Q/film.log" 2>&1
{ up VERSION=2; for n in 1 2 3; do echo "## v2 crowd 33, run $n"; calm; ( look 20 x ) & crowd 33; wait; done; python3 "$R/series.py" "$O/33.csv" "v2 33"
  for n in 1 2 3; do for r in 100 150 300; do echo "## v2 crowd $r, run $n"; calm; ( look 20 ) & crowd $r; wait; python3 "$R/series.py" "$O/$r.csv" "v2 $r"; done; done; } > "$Q/next.log" 2>&1
{ python3 "$R/series.py" "$O/polite.csv" polite
  up VERSION=1 LINES=8; echo "## v1, 8 lines, crowd 33"; calm; ( look 20 x ) & crowd 33; wait
  up VERSION=1; sed -i.x 's/preAllocatedVUs: 500/preAllocatedVUs: 50/' load/crowd.js; for n in 1 2 3; do echo "## v1, 50 guests in k6, crowd 33, run $n"; crowd 33; done
  sed -i.x 's/preAllocatedVUs: 50,/preAllocatedVUs: 500,/' load/crowd.js; docker compose stop hall >/dev/null 2>&1; echo "## hall away"; docker compose exec -T db psql -q -c "UPDATE ticket SET seat = NULL, code = NULL WHERE number = 4712"; up2() { VERSION=2 docker compose up -d --no-deps --wait shop >/dev/null 2>&1; }; up2; curl -s -d 4712 $S/swap; docker compose exec -T db psql -c "SELECT * FROM ticket WHERE number = 4712"; docker compose start hall >/dev/null 2>&1; sleep 2; curl -s -d 4712 $S/swap; } > "$Q/more.log" 2>&1
docker compose down -v >/dev/null 2>&1; python3 "$R/boxes.py" 20770 "$R" "$P" > "$Q/boxes.log" 2>&1
sed -i.x "s#$T#<this folder>#g; s/$P/ticketline-load/g; s/:20770/:8000/g" "$Q"/*.log; rm -f "$Q"/*.log.x
