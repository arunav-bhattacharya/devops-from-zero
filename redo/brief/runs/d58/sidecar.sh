#!/bin/bash
# sidecar.sh COPY_FOLDER: box 6 and the task of the lab (a third copy), with the ports that the containers really have
set -u
here=$(cd "$(dirname "$0")" && pwd); top=$(cd "$here/../../../.." && pwd); copy=$1
rm -rf "$copy"; cp -R "$top/labs/wheelhouse" "$copy"; cd "$copy"
sed -i '' 's/^name: wheelhouse/name: dfz-d58-wheelhouse/; s/127.0.0.1:8000:/127.0.0.1:20580:/; s/127.0.0.1:8001:/127.0.0.1:20581:/; s/127.0.0.1:8002:/127.0.0.1:20582:/; s/127.0.0.1:10000:/127.0.0.1:20583:/; s/127.0.0.1:9901:/127.0.0.1:20584:/' compose*.yaml
sed -i '' 's/localhost:10000/localhost:20583/' watch.py
dc() { docker compose -f compose.yaml -f compose.proxy.yaml "$@"; }
trap 'dc down --remove-orphans >/dev/null 2>&1' EXIT
dc up -d >/dev/null 2>&1; sleep 3
echo '$ docker run --rm --network container:wheelhouse-shop-1 nginx:1.28 curl -sS localhost:8000/'
docker run --rm --network container:dfz-d58-wheelhouse-shop-1 nginx:1.28 curl -sS localhost:8000/
echo '$ docker run --rm nginx:1.28 curl -sS localhost:8000/'
docker run --rm nginx:1.28 curl -sS localhost:8000/
echo; echo '## the task: a third copy'
docker compose pause timetable-b >/dev/null 2>&1; python3 watch.py 10
python3 - <<'P'
s = open("compose.yaml").read(); i = s.index("  delivery-a:"); j = s.index("  delivery-b:")
c = s[i:j].replace("delivery-a:", "delivery-c:").replace("COPY: a", "COPY: c").replace("20581:", "20585:").replace("healthcheck: &health", "healthcheck: *health")
c = c[:c.index("*health") + 7] + "\n\n"
open("compose.yaml", "w").write(s.replace("  # Each copy reads", c + "  # Each copy reads"))
e = open("envoy.yaml").read(); l = [x for x in e.split("\n") if "address: delivery-b" in x][0]
open("envoy.yaml", "w").write(e.replace(l, l + "\n" + l.replace("delivery-b", "delivery-c")))
P
docker run --rm -v "$PWD":/work -w /work envoyproxy/envoy:v1.38.9 envoy --mode validate -c envoy.yaml 2>&1 | tail -1
echo '-- up while timetable-b is paused'; dc up -d 2>&1 | tail -2
echo '-- up after unpause'; docker compose unpause timetable-b >/dev/null 2>&1; dc up -d 2>&1 | tail -1; docker compose pause timetable-b >/dev/null 2>&1
docker restart dfz-d58-wheelhouse-envoy-1 >/dev/null; sleep 3
for i in 1 2 3 4 5 6 7 8 9; do curl -s -w '%{time_total} s\n' localhost:20583/day; done
