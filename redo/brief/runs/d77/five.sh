#!/bin/bash
# five.sh PORT OUT: the claims of the lab, again and again, with no wait for a calm moment. Each line has the load of the computer before the run
# version 1 fails with 33 and version 2 passes: five times in a row. Then version 1 with 5, 8 and 9 lines, and version 2 with 16 lines and 400 guests, three times each
. "$(dirname "$0")/lib.sh" "five" "$1"; mkdir -p "$R/$2"
one() { up VERSION=$2 LINES=$3; l=$(uptime | sed 's/.*averages*: //'); k6 run --quiet -e RATE=$4 /load/crowd.js > o.txt; c=$?
  echo "$1, version $2, $3 lines, rate $4: exit $c, $(grep -o "p(95)=[0-9.]*m*s" o.txt | head -1), failed $(grep -o 'http_req_failed[^%]*%' o.txt | grep -o '[0-9.]*%'), load before: $l"; }
{ for n in 1 2 3 4 5; do one "round $n" 1 4 33; one "round $n" 2 4 33; done
  for n in 1 2 3; do one "run $n" 1 5 33; one "run $n" 1 8 33; one "run $n" 1 9 33; one "run $n" 2 16 400; done; } > "$R/$2/five.log" 2>&1
