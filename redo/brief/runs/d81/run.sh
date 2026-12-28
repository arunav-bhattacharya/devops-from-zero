#!/usr/bin/env bash
# Runs a list of commands, or a script, against a fresh practice AWS. $1 = film.cmds (default), extra.sh or boxes.sh. HOME must be a scratch folder.
R="$(cd "$(dirname "$0")" && pwd)"; cd "$R/../../../../labs/invoice-counter" || exit 1
export PORT="${PORT:-20810}"; f="${1:-film.cmds}"
./practice.sh && source practice/env || exit 1
case $f in *.cmds) python3 "$R/../../../tools/runbox.py" d81 . "$R/$f";; *) bash "$R/$f";; esac
./practice.sh stop
