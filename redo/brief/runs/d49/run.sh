#!/bin/bash
# The terminals of the film, or the boxes of the page (run.sh page). In a copy of the lab, with names and a port of this lesson.
# run.sh COPY_FOLDER [page]
set -eu
top=$(cd "$(dirname "$0")/../../../.." && pwd); copy=$1; mode=${2:-film}
rm -rf "$copy"; cp -R "$top/labs/bookshop-watch" "$copy"
export COMPOSE_PROJECT_NAME=dfz-d49-bookshop-watch SHOP_PORT=20490 SHOP=http://localhost:20490
stop() { (cd "$copy" && docker compose down 2>/dev/null >&2); }
stop; trap stop EXIT
if [ "$mode" = page ]; then python3 "$top/redo/tools/runbox.py" d49 "$copy" --page --ports 8000
else python3 "$top/redo/tools/runbox.py" d49 "$copy" "$top/redo/brief/runs/d49/film.cmds" --ports 8000; fi
