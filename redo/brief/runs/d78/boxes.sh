#!/bin/bash
# The boxes of the page as they stand there, in a new cluster.
V=c PORT=20788; . "$(dirname "$0")/lib.sh"; exec > "$R/boxes.log" 2>&1; trap gone EXIT; cp -R $ROOT/labs/tabletop $T/lab; cd $T/lab
sed -i.x "s/name: tabletop/name: $C/; s/8078/$PORT/" cluster.yaml guests.py; sed -i.x "s/tabletop-orders/$C-orders/" *.yaml */*.yaml; rm -f *.x */*.x; quick
for _ in $(seq 90); do docker ps --format '{{.Names}}' | grep -qE '^dfz-d78b?-control' || break; sleep 10; done      # only one cluster of this lesson at a time
date -u; python3 "$R/boxes.py" "$ROOT" "$T/lab" "$C" "$PORT"; date -u; cd /; gone; trap - EXIT; bash "$R/more2.sh"
