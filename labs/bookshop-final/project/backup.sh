#!/bin/bash
# Brings a copy of the orders out of the cluster, into backup/. A timetable (cron) can start it each night.
cd "$(dirname "$0")" || exit 2
mkdir -p backup; file=backup/orders-$(date +%Y%m%d-%H%M%S).rdb
kubectl --context kind-bookshop-final -n shop exec deployment/redis -- \
  sh -c '[ "$(redis-cli save)" = OK ] && cat /data/dump.rdb' > "$file" || { rm "$file"; echo "no copy"; exit 1; }
echo "$file: $(wc -c < "$file" | tr -d ' ') bytes"
