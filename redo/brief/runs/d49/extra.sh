#!/bin/bash
# Three runs of: processor busy and store stopped (page part 2), the times of failed payments (part 3), and the task of the lab.
set -eu
top=$(cd "$(dirname "$0")/../../../.." && pwd); copy=$1; S=localhost:20490
rm -rf "$copy"; cp -R "$top/labs/bookshop-watch" "$copy"; cd "$copy"
export COMPOSE_PROJECT_NAME=dfz-d49-bookshop-watch SHOP_PORT=20490
stop() { docker compose down >/dev/null 2>&1; }
stop; trap stop EXIT
docker compose up -d --wait >/dev/null 2>&1
cpu() { docker compose stats --no-stream --format '{{.Name}} {{.CPUPerc}}' | grep shop-1 | cut -d' ' -f2; }
loop() { for _ in $(seq "$1"); do curl -s -o /dev/null -w '%{http_code} %{time_total}\n' -X POST $S/pay; done; }
for r in 1 2 3; do
  echo "run $r"
  docker compose exec -d shop timeout 8 python -c "while True: pass"
  echo "  core busy:     processor $(cpu), payment $(loop 1)"
  sleep 10; docker compose stop redis >/dev/null 2>&1; sleep 2
  echo "  store stopped: processor $(cpu), payment $(loop 1)"
  loop 20 | sort -k2 -n | awk '{t[NR]=$2; c[$1]++} END {for (k in c) printf "  20 payments: %s x %s,", c[k], k; print " fastest " t[1] ", slowest " t[NR]}'
  docker compose start redis >/dev/null 2>&1; sleep 1
  loop 200 | sort -k2 -n | awk '{t[NR]=$2; c[$1]++} END {for (k in c) printf "  200 payments: %s x %s,", c[k], k; print " fastest " t[1] ", slowest " t[NR]}'
done
echo "the task: 20 slow payments, 180 normal ones"
curl -s -X POST "$S/test?slow=400"; loop 20 > sli.txt; curl -s -X POST $S/test; loop 180 >> sli.txt
awk '$1 < 500 && $2 <= 0.3 {good++} END {print 100 * good / NR}' sli.txt
python3 error_budget.py 99 30 10000 --failed 10 --hours 1
echo "the drill: 99.5 percent, 20,000 for each day, 1 percent fails"
python3 error_budget.py 99.5 30 20000; python3 error_budget.py 99.5 30 20000 --failed 1
