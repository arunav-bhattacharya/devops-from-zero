#!/bin/bash
# extra.sh: the last two rates of the film with version 2, three times each. Log: $OUT/extra.log
. "$(dirname "$0")/lib.sh" extra 20771; Q="$R/${OUT:-m2}"; mkdir -p "$Q"
eval "$(grep -E '^calm\(\)' "$R/all.sh")"
{ up VERSION=2; docker compose --profile load pull -q k6 >/dev/null 2>&1; for n in 1 2 3; do for r in 66 400; do echo "## v2 crowd $r, run $n"; calm
  ( sleep 20; curl -s -m 5 $S/line; docker stats --no-stream --format '{{.Name}} {{.CPUPerc}} {{.MemUsage}}' | grep "$P" | sed "s/$P-//" ) & docker compose run --rm -T k6 run --quiet -e RATE=$r /load/crowd.js 2>&1 | grep -v 'Container\|^ *$'; echo "exit ${PIPESTATUS[0]}"; wait; echo "load of this Mac: $(uptime | sed 's/.*averages*: //')"; done; done; } > "$Q/extra.log" 2>&1
sed -i.x "s#$T#<this folder>#g; s/$P/ticketline-load/g" "$Q/extra.log"; rm -f "$Q/extra.log.x"
