#!/usr/bin/env bash
# check.sh: the run of the fresh checker. All boxes of the page again, with a home folder of its own.
W=$(mktemp -d "$TMPDIR/box.XXXXXX");   # the Docker of the second Mac sees only folders under the home folder
export HOME=$W/home; mkdir -p "$HOME"; H=$(cd "$(dirname "$0")" && pwd); trap 'rm -rf "$W"' EXIT
command -v uv > /dev/null || { echo "no uv"; exit 1; }
mkdir -p "$W/w"; [ d37 = d36 ] && python3 "$H/boxes.py" "$W/w"
bash "$H/run.sh" "$W/w" boxes check; docker ps -a --filter name=dfz-d37- --format '{{.Names}}'
