#!/bin/bash
# How many series stop a Prometheus with 64 MiB? Three runs in steps of 5,000 customers, then one run with sample_limit: 500.
# crash.sh COPY_FOLDER (a copy of labs/bookshop-watch). It uses the names and the ports of the lesson.
cd "$1" || exit 1
export COMPOSE_PROJECT_NAME=dfz-d50-bookshop-watch SHOP_PORT=20500 PROM_PORT=20501 NODE_PORT=20502 SHOP=http://localhost:20500 PROM=http://localhost:20501
export COMPOSE_FILE=compose.yaml:compose.watch.yaml METRICS=./customer_metrics.py PROM_MEMORY=64m
c=$COMPOSE_PROJECT_NAME-prometheus-1
trap 'docker compose down -v >/dev/null 2>&1' EXIT
one() { python3 ask.py "$1" 2>/dev/null | awk '{print $NF}'; }
for run in 1 2 3 limit; do
  docker compose down -v >/dev/null 2>&1
  if [ $run = limit ]; then sed -i.old 's/  - job_name: shop/&\n    sample_limit: 500/' prometheus/prometheus.yml; fi
  docker compose up -d --wait >/dev/null 2>&1; sleep 17
  echo "run $run, idle: $(docker stats --no-stream --format '{{.MemUsage}}' $c)"
  for last in 5000 10000 15000 20000 25000 30000 35000 40000; do
    python3 customers.py $((last - 4999)) $last >/dev/null; sleep 17
    state=$(docker inspect -f '{{.State.Status}}, exit {{.State.ExitCode}}, OOMKilled {{.State.OOMKilled}}' $c)
    echo "  $last customers: $state, series $(one prometheus_tsdb_head_series), up of the shop $(one 'up{job="shop"}')"
    case $state in running*) ;; *) break ;; esac
  done
done
