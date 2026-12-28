#!/bin/bash
# The pictures for the drawer. The live lab ran for some time with no fault (up.sh started it). Now the store stops, for about four minutes.
. redo/brief/runs/d53/env.sh; cd "$COPY" || exit 1
S='sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m])) / sum(rate(campus_responses_total{service="courses"}[1m]))'
docker compose stop redis 2>&1 | tail -1; date
sleep 215; until python3 ask.py "$S" | grep -qE '^0.91(6[5-9]|7[0-4])'; do sleep .2; done
P=$RUNS/pics; shot() { node $RUNS/shot.cjs "$@"; }
export NEED=91.7%
(shot $P/bad-wide.png '/d/campus?kiosk' 1280 720 & shot $P/bad-page.png /d/campus 1440 900 & shot $P/bad-phone.png /d/campus 390 844 & NEED= shot $P/old-wide.png '/d/campus-old?kiosk' 1280 720 & NEED= shot $P/old-phone.png /d/campus-old 390 844 & wait)
NEED= shot $P/library.png '/d/campus?kiosk&var-service=library' 1280 720
node $RUNS/where.cjs $P/where.png
python3 ask.py "$S"
# the new form of the JSON (v2), as a file in the folder
curl -s -u admin:admin "$GRAFANA/apis/dashboard.grafana.app/v2/namespaces/default/dashboards/campus" > /tmp/dfz-d53-v2.json
jq -r '.apiVersion, .kind' /tmp/dfz-d53-v2.json
jq 'del(.metadata) + {metadata: {name: "campus-v2"}} | .spec.title = "Campus v2"' /tmp/dfz-d53-v2.json > grafana/dashboards/v2.json; rm /tmp/dfz-d53-v2.json
sleep 40; echo "the file in the new form:"; curl -s $GRAFANA/api/dashboards/uid/campus-v2 | jq -c '[.message, .meta.provisionedExternalId, .dashboard.title]'
docker compose logs --since 45s grafana | grep -E 'level=(error|warn)' | grep -i dash | tail -3 | cut -c1-400; rm grafana/dashboards/v2.json
docker compose start redis 2>&1 | tail -1; until python3 ask.py "$S < 0.0001" | grep -qv rows; do sleep 1; done
export NEED=0.0%
(shot $P/good-wide.png '/d/campus?kiosk' 1280 720 & shot $P/good-phone.png /d/campus 390 844 & wait)
docker compose stop prometheus 2>&1 | tail -1; sleep 3; NEED= shot $P/no-prometheus.png '/d/campus?kiosk' 1280 720; docker compose start --wait prometheus 2>&1 | tail -1; export NEED=
python3 make_week.py > prometheus/week.txt; docker compose exec prometheus promtool tsdb create-blocks-from openmetrics --quiet /etc/prometheus/week.txt /prometheus; docker compose restart prometheus 2>&1 | tail -1; sleep 8; shot $P/windows.png '/d/windows?kiosk' 1280 720
docker compose stop students 2>&1 | tail -1; python3 ask.py --wait 'sum(rate(campus_responses_total{service="courses"}[1m])) == 0'; shot $P/nobody.png '/d/campus?kiosk' 1280 720; docker compose start students 2>&1 | tail -1; date
