#!/bin/bash
# The lab of the page on the second Mac, because 60,000 customers at once did not stop Prometheus there. Two ways, each two times:
#   once = 60,000 customers in one call (the old text); steps = 20,000 in each call, with a visit of Prometheus between two calls.
# It writes lab-mac2.log beside this script.
cd "$(dirname "$0")/../../../.." || exit 1; LOG=$PWD/redo/brief/runs/d50/lab-mac2.log; W=${TMPDIR:?}/lab50; mkdir -p "$W" && cp -R labs/bookshop-watch/. "$W/" && cd "$W" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d50-bookshop-watch SHOP_PORT=20500 PROM_PORT=20501 NODE_PORT=20502 SHOP=http://localhost:20500 PROM=http://localhost:20501
export COMPOSE_FILE=compose.yaml:compose.watch.yaml METRICS=./customer_metrics.py PROM_MEMORY=64m
c=$COMPOSE_PROJECT_NAME-prometheus-1
trap 'docker compose down -v >/dev/null 2>&1' EXIT
one() { python3 ask.py "$1" 2>/dev/null | awk '{print $NF}'; }
state() { echo "  $1: $(docker inspect -f '{{.State.Status}} {{.State.ExitCode}}, OOMKilled {{.State.OOMKilled}}' $c), memory $(docker stats --no-stream --format '{{.MemUsage}}' $c), series $(one prometheus_tsdb_head_series), up of the shop $(one 'up{job="shop"}'), seconds of the visit $(one 'scrape_duration_seconds{job="shop"}')"; }
{
for way in once steps once steps; do
  docker compose down -v >/dev/null 2>&1; docker compose up -d --wait >/dev/null 2>&1; echo "$way"
  if [ $way = once ]; then
    echo "  $(python3 customers.py 1 60000)"; sleep 20; state "20 s later"; sleep 30; state "50 s later"
    echo "  $(python3 customers.py 60001 90000)"; sleep 20; state "after the hint, 20 s later"
  else
    for a in 1 20001 40001; do echo "  $(python3 customers.py $a $((a + 19999)))"; sleep 20; state "after $((a + 19999))"; done
  fi
  docker compose start prometheus >/dev/null 2>&1; sleep 40; state "a new start, 40 s later"
done
} > "$LOG" 2>&1
cat "$LOG"
