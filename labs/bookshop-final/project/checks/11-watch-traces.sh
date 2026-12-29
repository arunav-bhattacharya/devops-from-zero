#!/bin/bash
# One order with a number of our own comes back as a trace.
. checks/lib.sh
id=$(openssl rand -hex 16)
curl -s --max-time 10 -o /dev/null -X POST -H "traceparent: 00-$id-$(openssl rand -hex 8)-01" \
  "http://localhost:8068/order?customer=check"
for try in 1 2 3 4 5 6 7 8; do
  steps=$(ask "http://localhost:16068/api/traces/$id" | jq -r '.data[0].spans | length')
  [ "${steps:-0}" -gt 1 ] && { echo "the trace of a new order has $steps steps"; exit 0; }
  sleep 2
done
stop "no trace of a new order"
