#!/bin/bash
# all measurements that are not in film.cmds. Logs: update-1.log to update-3.log, locks.log, pairs.log
cd "$(dirname "$0")"; R=$PWD; for n in 1 2 3; do python3 boxrun.py update.cmds > update-$n.log 2>&1; done
T=$(mktemp -d "${TMPDIR:-/tmp}/dfz-d75-XXXX"); cp -R ../../../../labs/wheelaway "$T/lab"; cd "$T/lab"
trap 'cd "$T/lab"; docker compose down -v --remove-orphans >/dev/null 2>&1; docker image rm -f dfz-d75m:1.0 >/dev/null 2>&1; docker image prune -f --filter label=dfz=d75 >/dev/null; rm -rf "$T"' EXIT
sed -i.x -e 's/^name: wheelaway/name: dfz-d75m/; s/wheelaway:1.0/dfz-d75m:1.0/; s/"8001:/"20751:/; s/"8002:/"20752:/; s/build: \./build: {context: ., labels: {dfz: d75}}/' compose.yaml
docker compose up -d --build --wait >/dev/null 2>&1
docker compose exec -T db psql -q -f /fill.sql; docker compose exec -T new python - < "$R/locks.py" > "$R/locks.log" 2>&1
bash "$R/pairs.sh" > "$R/pairs.log" 2>&1
