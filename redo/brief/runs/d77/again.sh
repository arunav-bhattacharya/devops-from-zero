#!/bin/bash
# again.sh: the runs for the page and the film that need a quiet computer: version 2 with 66 and 400, and k6 with only 50 virtual users. It waits until the load is below the number of processors (4 minutes at most for each run). Log: again.log
. "$(dirname "$0")/lib.sh" again 20775; Q="$R/${OUT:-m2}"
eval "$(grep -E '^(stats|look|crowd)\(\)' "$R/all.sh")"; O="$T/out"; mkdir -p "$O"; chmod 777 "$O"
calm() { [ -n "$was" ] && { was=; return; }; for t in $(seq 48); do l=$(uptime | sed 's/.*averages*: //; s/ .*//'); [ "$(echo "$l < $(sysctl -n hw.ncpu)" | bc)" = 1 ] && { echo "calm: load $l"; return; }; sleep 5; done; echo "NOT CALM"; }
{ up VERSION=2; for n in 1 2 3; do for r in 66 400; do echo "## v2 crowd $r, run $n"; calm; was=1; ( look 20 x ) & crowd $r; wait; was=; done; done
  up VERSION=1; sed -i.x 's/preAllocatedVUs: 2000/preAllocatedVUs: 50/' load/crowd.js; for n in 1 2 3; do echo "## v1, 50 guests in k6, crowd 33, run $n"; crowd 33; done; } > "$Q/again.log" 2>&1
sed -i.x "s#$T#<this folder>#g; s/$P/ticketline-load/g" "$Q/again.log"; rm -f "$Q/again.log.x"
