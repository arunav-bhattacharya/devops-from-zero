#!/bin/bash
# extra.sh COPY_FOLDER: the measurements of the page that need another envoy.yaml, and the long watch
set -u
here=$(cd "$(dirname "$0")" && pwd); top=$(cd "$here/../../../.." && pwd); copy=$1
rm -rf "$copy"; cp -R "$top/labs/wheelhouse" "$copy"; cd "$copy"
sed -i '' 's/^name: wheelhouse/name: dfz-d58-wheelhouse/; s/127.0.0.1:8000:/127.0.0.1:20580:/; s/127.0.0.1:8001:/127.0.0.1:20581:/; s/127.0.0.1:8002:/127.0.0.1:20582:/; s/127.0.0.1:10000:/127.0.0.1:20583:/; s/127.0.0.1:9901:/127.0.0.1:20584:/' compose*.yaml
sed -i '' 's/localhost:8000/localhost:20580/; s/localhost:10000/localhost:20583/' orders.py watch.py
cp envoy.yaml right.yaml
dc() { docker compose -f compose.yaml -f compose.proxy.yaml "$@"; }
quiet() { "$@" >/dev/null 2>&1; }
trap 'quiet dc down --remove-orphans' EXIT
new() { echo; echo "## $1"; cp right.yaml envoy.yaml; [ -n "${2:-}" ] && python3 -c "$2"; quiet docker unpause dfz-d58-wheelhouse-timetable-a-1 dfz-d58-wheelhouse-timetable-b-1 dfz-d58-wheelhouse-delivery-b-1; quiet dc up -d --wait; quiet dc restart -t 1 envoy; sleep 4; }
ask() { curl -s -m 40 -w ' %{http_code} %{time_total} s\n' "$@" localhost:20583/day | tr -d '\n'; echo; }
flags() { curl -s localhost:20584/clusters | grep -E 'hostname|health_flags' | sed 's/^delivery:://'; }
stats() { curl -s localhost:20584/stats | grep -E 'per_try_timeout|rq_retry:|rq_retry_success|ejections_active|ejections_enforced_total|upstream_rq_total|upstream_rq_timeout'; }
CUT='import re;p="envoy.yaml";s=open(p).read()'
END='open(p,"w").write(s)'

for r in 1 2 3; do new "watch, run $r"; quiet dc pause timetable-b; python3 watch.py 150; stats; done
new "no limit and no retry in the file" "$CUT;s=re.sub(r' +timeout: 3s\n +retry_policy:.*?max_attempts: 3\n','',s,flags=re.S);$END"
grep -c retry envoy.yaml; quiet dc pause timetable-b; for i in 1 2 3 4; do ask; done
new "3 s for all, and no limit for one try" "$CUT;s=re.sub(r' +per_try_timeout: 1s\n','',s);$END"
quiet dc pause timetable-b; for i in 1 2 3 4; do ask; done; stats
new "both timetables stand still"
quiet dc pause timetable-a timetable-b; for i in 1 2 3; do ask; done; stats; flags; python3 orders.py 4
new "no max_ejection_percent" "$CUT;s=re.sub(r' +max_ejection_percent: 50\n','',s);$END"
quiet dc pause timetable-b; for i in 1 2 3 4 5 6 7 8 9 10; do ask; done; flags
HC='s=s.replace("      outlier_detection:\n","      health_checks:\n        - timeout: 1s\n          interval: 5s\n          no_traffic_interval: 5s\n          unhealthy_threshold: 2\n          healthy_threshold: 1\n          http_health_check: { path: /health }\n      outlier_detection:\n")'
new "with an active health check, the timetable stands still" "$CUT;$HC;$END"
quiet dc pause timetable-b; python3 watch.py 40; stats; flags
new "the same, successful_active_health_check_uneject_host: false" "$CUT;$HC;s=s.replace('max_ejection_percent: 50','max_ejection_percent: 50\n        successful_active_health_check_uneject_host: false');$END"
quiet dc pause timetable-b; python3 watch.py 40; stats; flags
new "with an active health check, the copy itself stands still" "$CUT;$HC;$END"
quiet dc pause delivery-b; python3 watch.py 25; stats; flags
new "a POST is repeated too"
ask -X POST; stats
new "a POST with its own route" "$CUT;s=s.replace('                        - match: { prefix: \"/\" }\n','                        - match:\n                            prefix: \"/\"\n                            headers:\n                              - name: \":method\"\n                                string_match: { exact: POST }\n                          route:\n                            cluster: delivery\n                            timeout: 3s\n                        - match: { prefix: \"/\" }\n',1);$END"
ask -X POST; stats; ask
echo; echo "## the cure without a proxy: timeout=2 in shop.py"
quiet dc down --remove-orphans
sed -i '' 's|urlopen(DELIVERY + "/day")|urlopen(DELIVERY + "/day", timeout=2)|' shop.py; grep -n timeout=2 shop.py
quiet docker compose up -d --wait; quiet docker compose pause timetable-b; for r in 1 2 3; do python3 orders.py 20; done
for i in 1 2 3 4 5 6; do curl -s -w '%{time_total} s\n' localhost:20580/order; done
