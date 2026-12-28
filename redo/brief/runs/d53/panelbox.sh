#!/bin/bash
# The box "Build the panel Errors" and the variable, from a fresh start of the lab to its end
bash redo/brief/runs/d53/down.sh >/dev/null 2>&1; bash redo/brief/runs/d53/up.sh | tail -3; . redo/brief/runs/d53/env.sh; cd "$COPY" || exit 1
python3 ask.py --wait 'sum(rate(campus_responses_total{service="courses"}[1m])) > 5'; docker compose stop redis 2>&1 | tail -1
python3 ask.py --wait 'sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m])) / sum(rate(campus_responses_total{service="courses"}[1m])) > 0.914'
cd "$TOP"; for s in panel variable; do echo "=== $s"; node $RUNS/ui.cjs $RUNS/ui-$s.js; done
bash redo/brief/runs/d53/down.sh; docker ps -a --format '{{.Names}}' | grep dfz-d53
