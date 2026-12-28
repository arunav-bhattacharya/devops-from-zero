#!/bin/bash
# burst.sh COPY_FOLDER: twenty orders at the same moment, directly after a start of Envoy, so copy B is still in the list
set -u
here=$(cd "$(dirname "$0")" && pwd); top=$(cd "$here/../../../.." && pwd); copy=$1
rm -rf "$copy"; cp -R "$top/labs/wheelhouse" "$copy"; cd "$copy"
sed -i '' 's/^name: wheelhouse/name: dfz-d58-wheelhouse/; s/127.0.0.1:8000:/127.0.0.1:20580:/; s/127.0.0.1:8001:/127.0.0.1:20581:/; s/127.0.0.1:8002:/127.0.0.1:20582:/; s/127.0.0.1:10000:/127.0.0.1:20583:/; s/127.0.0.1:9901:/127.0.0.1:20584:/' compose*.yaml
sed -i '' 's/localhost:8000/localhost:20580/' orders.py
dc() { docker compose -f compose.yaml -f compose.proxy.yaml "$@"; }
trap 'dc down --remove-orphans >/dev/null 2>&1' EXIT
dc up -d >/dev/null 2>&1; sleep 3; dc pause timetable-b >/dev/null 2>&1
round() { for r in 1 2 3 4 5 6; do docker restart -t 1 dfz-d58-wheelhouse-envoy-1 >/dev/null; sleep 3; python3 orders.py 20 | tr '\n' ' '; echo; curl -s localhost:20584/stats | grep -E 'rq_retry_overflow|rq_retry:|per_try_timeout|delivery.upstream_rq_timeout|delivery.upstream_rq_(503|504)' | sed 's/cluster.delivery.//' | tr '\n' ' '; echo; done; }
echo "## the file of the lab"; round
echo "## without max_retries: 10"; sed -i '' '/circuit_breakers:/,/max_retries/d' envoy.yaml; round
