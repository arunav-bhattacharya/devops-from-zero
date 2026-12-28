#!/bin/bash
# waits.sh: from the full disk to the message, on the second Mac. Six copies of the lab at one time: 1 to 3 run for some minutes before, 4 to 6 have a restart of Prometheus directly before.
# For each one: the seconds from the file to activeAt (the first check of the rule with a row), from there to the message, and the sum. Log: waits.log
O=$PWD/redo/brief/runs/d52; LAB=$PWD/labs/bookshop-watch; W=$(mktemp -d)
export COMPOSE_FILE=compose.yaml:compose.watch.yaml:compose.query.yaml:compose.alarm.yaml SHOP_PORT=0 PROM_PORT=0 NODE_PORT=0 ALERT_PORT=0
one() {
  cp -R "$LAB" "$W/$1"; cd "$W/$1" || exit; export COMPOSE_PROJECT_NAME=dfz-d52-t$1
  sed -i.x -e 's/avail{/avail_bytes{/' -e 's/size{/size_bytes{/' prometheus/alarms/bookshop.yml; rm prometheus/alarms/*.x
  docker compose up -d --wait >/dev/null 2>&1; sleep $((60 + $1 * 7))
  [ "$1" -gt 3 ] && docker compose restart prometheus >/dev/null 2>&1
  T=$(date -u +%s); docker compose exec -T redis fallocate -l 95M /data/big-file; A=
  until docker compose logs receiver | grep -q "RINGS DiskAlmostFull"; do
    a=$(docker compose exec -T prometheus wget -qO- http://localhost:9090/api/v1/alerts 2>/dev/null | grep -o '"activeAt":"[^"]*"' | tail -1 | cut -d'"' -f4); [ -n "$a" ] && A=$a
    [ $(($(date -u +%s) - T)) -gt 400 ] && break; sleep 3
  done
  python3 - "$T" "$A" "$(docker compose logs --no-log-prefix receiver | grep PAGER | cut -d' ' -f1)" "$1" <<'P'
import datetime as d, sys
u = d.timezone.utc; t = d.datetime.fromtimestamp(int(sys.argv[1]), u); a = d.datetime.fromisoformat(sys.argv[2].replace("Z", "")[:26]).replace(tzinfo=u); m = d.datetime.combine(t.date(), d.time.fromisoformat(sys.argv[3]), u)
print(f"copy {sys.argv[4]} ({'after a restart' if int(sys.argv[4]) > 3 else 'runs already'}): pending after {(a - t).total_seconds():.0f} s, message {(m - a).total_seconds():.0f} s later, sum {(m - t).total_seconds():.0f} s")
P
  docker compose down -v --rmi local >/dev/null 2>&1
}
for i in 1 2 3 4 5 6; do (one $i) & done > "$W/log" 2>&1; wait; sort "$W/log" > "$O/waits.log"; cat "$O/waits.log"; rm -rf "$W"
