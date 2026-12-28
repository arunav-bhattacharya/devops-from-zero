#!/bin/bash
# The boxes of the page as they stand there, in a new cluster. The last box ends the stand-in and the cluster, as the page does.
V=c; . "$(dirname "$0")/lib.sh"; exec > "$R/boxes.log" 2>&1
trap '[ -f $T/lab/cloud.pid ] && kill "$(cat $T/lab/cloud.pid)" 2>/dev/null; gone' EXIT
cp -R $ROOT/labs/bookshop-recipes $T/lab; cd $T/lab; sed -i.x "s/bookshop-recipes:1.0/$C-shop:1.0/" *.yaml; rm -f *.x
echo "$(sysctl -n hw.ncpu) cores; Docker: $(docker info --format '{{.NCPU}} processors, {{.MemTotal}} bytes')"; date -u; uptime
python3 "$R/boxes.py" "$ROOT" "$T/lab" "$C"; date -u; uptime
