#!/bin/bash
# All pictures again with the normal dark look of Grafana, from a fresh start. The lab runs 22 minutes with no fault first, so the graphs have a good past. Log: dark.log
exec > redo/brief/runs/d53/dark.log 2>&1
bash redo/brief/runs/d53/down.sh >/dev/null 2>&1; bash redo/brief/runs/d53/up.sh; sleep 1320
bash redo/brief/runs/d53/final.sh
. redo/brief/runs/d53/env.sh; cd "$COPY" || exit 1; docker compose stop redis 2>&1 | tail -1
python3 ask.py --wait 'sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m])) / sum(rate(campus_responses_total{service="courses"}[1m])) > 0.914'
cd "$TOP"; for s in panel variable save; do echo "=== $s"; node $RUNS/ui.cjs $RUNS/ui-$s.js; done
bash redo/brief/runs/d53/down.sh; docker ps -a --format '{{.Names}}' | grep dfz-d53
