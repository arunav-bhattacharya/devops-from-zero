#!/bin/bash
# The checker's run: the boxes of the page, each pasted at once into a real zsh, in a new cluster.
V=d; . "$(dirname "$0")/lib.sh"; exec > "$T.log" 2>&1
trap '[ -f $T/lab/cloud.pid ] && kill "$(cat $T/lab/cloud.pid)" 2>/dev/null; gone; cp "$T.log" "$R/paste.log"; rm -f "$T.log"' EXIT
cp -R $ROOT/labs/bookshop-recipes $T/lab; cd $T/lab; sed -i.x "s/bookshop-recipes:1.0/$C-shop:1.0/" *.yaml; rm -f *.x
echo "$(sysctl -n hw.ncpu) cores; Docker: $(docker info --format '{{.NCPU}} processors, {{.MemTotal}} bytes')"; date -u; uptime; docker system df
python3 "$R/paste.py" "$ROOT" "$T/lab" "$C"; date -u; uptime
