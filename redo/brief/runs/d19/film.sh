#!/bin/bash
# film.sh SCRATCH NAME LIST: run LIST.cmds in a new copy of the lab, and write NAME.log
cd "$(dirname "$0")" || exit 1; T=$1/$2/lab
rm -rf "${1:?}/$2"; mkdir -p "$1/$2"; cp -R ../../../../labs/nailbox-build "$T"
uv run -q --with pyte python run.py "$3.cmds" "$T" "d19-$2-$(date +%s)" > "$2.log" 2>&1
