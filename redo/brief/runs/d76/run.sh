#!/bin/bash
# run.sh COPY_FOLDER FILE.cmds | page     runs commands in a copy of the lab, with the names and ports of this lesson
set -eu
here=$(cd "$(dirname "$0")" && pwd); top=$(cd "$here/../../../.." && pwd); copy=$1; what=$2
P=8080,8090,8082
rm -rf "$copy"; cp -R "$top/labs/wheelhouse-canary" "$copy"
sed -i '' 's/^name: /name: dfz-d76-/; s/127.0.0.1:8080:/127.0.0.1:20760:/; s/127.0.0.1:8090:/127.0.0.1:20761:/; s/127.0.0.1:8082:/127.0.0.1:20762:/' "$copy"/compose*.yaml
sed -i '' 's/localhost:8080/localhost:20760/; s/localhost:8090/localhost:20761/' "$copy"/customers.py "$copy"/*.py
stop() { (cd "$copy" && docker compose down --remove-orphans >/dev/null 2>&1; docker compose -f compose.flag.yaml down >/dev/null 2>&1); }
stop; trap stop EXIT
if [ "$what" = page ]; then python3 "$top/redo/tools/runbox.py" d76 "$copy" --page --names wheelhouse-canary-nginx-1 --ports $P
else python3 "$top/redo/tools/runbox.py" d76 "$copy" "$here/$what" --ports $P; fi
