#!/bin/bash
# run.sh COPY_FOLDER FILE.cmds | page     runs commands in a copy of the lab, with the names and ports of this lesson
set -eu
here=$(cd "$(dirname "$0")" && pwd); top=$(cd "$here/../../../.." && pwd); copy=$1; what=$2
P=8000,8001,8002,10000,9901
rm -rf "$copy"; cp -R "$top/labs/wheelhouse" "$copy"
sed -i '' 's/^name: wheelhouse/name: dfz-d58-wheelhouse/; s/127.0.0.1:8000:/127.0.0.1:20580:/; s/127.0.0.1:8001:/127.0.0.1:20581:/; s/127.0.0.1:8002:/127.0.0.1:20582:/; s/127.0.0.1:10000:/127.0.0.1:20583:/; s/127.0.0.1:9901:/127.0.0.1:20584:/' "$copy"/compose*.yaml
sed -i '' 's/localhost:8000/localhost:20580/; s/localhost:10000/localhost:20583/' "$copy"/orders.py "$copy"/watch.py
stop() { (cd "$copy" && docker compose down --remove-orphans >/dev/null 2>&1); }
stop; trap stop EXIT
if [ "$what" = page ]; then python3 "$top/redo/tools/runbox.py" d58 "$copy" --page --names wheelhouse-envoy-1,wheelhouse-shop-1 --ports $P
else python3 "$top/redo/tools/runbox.py" d58 "$copy" "$here/$what" --ports $P; fi
