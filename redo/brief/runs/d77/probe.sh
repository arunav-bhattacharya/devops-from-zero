#!/bin/bash
# probe.sh PORT OUT VARIANT...: which form of the lab holds on a busy computer? A variant: NAME:CPUS:SHARES
port=$1; out=$2; shift 2; . "$(dirname "$0")/lib.sh" "pr$port" "$port"; mkdir -p "$R/$out"
{ for v in "$@"; do IFS=: read -r name cpus sh <<< "$v"; cp "$R/../../../../labs/ticketline-load/compose.yaml" base.yaml
  sed -i.x -e "s/cpus: 0.5/cpus: $cpus/" compose.yaml; [ "$sh" != 0 ] && sed -i.x -E "s/^(  (db|hall|shop|k6):.*)$/\1\n    cpu_shares: $sh/" compose.yaml
  for ver in 2 1; do up VERSION=$ver; for r in 33 33 33 $([ $ver = 1 ] && echo 10 || echo "66 66"); do [ $ver$r$seen = 133x ] && continue; [ $ver = 1 ] && [ $r = 33 ] && seen=x
    ( sleep 15; docker stats --no-stream --format '{{.Name}} {{.CPUPerc}}' | grep "$P" | sed "s/$P-//" | tr '\n' ' ' > s.txt ) & k6 run --quiet -e RATE=$r /load/crowd.js > o.txt; c=$?; wait
    echo "$name v$ver rate $r exit $c $(grep -o "[✓✗] 'p(95).*" o.txt) $(grep -o 'med=[^ ]*' o.txt | head -1) $(cat s.txt) load $(uptime | sed 's/.*averages*: //')"; done; done; seen=
  sed -i.x -E '/cpu_shares/d; s/^    cpus: .*/    cpus: 0.5/' compose.yaml; done; } > "$R/$out/probe.log" 2>&1
