#!/bin/bash
# Each rule with the files of the lesson and with seeds 1 to 60, in a copy of the lab
cd "$(dirname "$0")/../../../.." || exit 1; T=$(mktemp -d); cp labs/alarm-storm/*.py "$T"; cd "$T" || exit 1
for s in 41 1 2 3; do python3 make_alarms.py --seed $s; echo "== seed $s: 300 alarms, the box is number $(grep -n 'network box' alarms.csv | cut -d: -f1), last alarm $(tail -1 alarms.csv | cut -c1-8)"
  for f in ten alarms night2; do for r in "time" "time,place" "time,place,words --like 0.5" "time,place,words --like 0.6" "time,words --like 0.6"; do
    printf '%-7s %-30s %s\n' $f "$r" "$(python3 group.py $f.csv --by $r | tail -2 | tr '\n' ' ')"; done; done; done
echo "== seeds 1 to 60: how often each result comes"
for s in $(seq 60); do python3 make_alarms.py --seed $s; for f in alarms night2; do for r in "time" "time,place" "time,place,words --like 0.5" "time,place,words --like 0.6"; do
  echo "$f $r: $(python3 group.py $f.csv --by $r | tail -1)"; done; done; done | sort | uniq -c
echo "== seeds 1 to 60, time,words: smallest and largest number of split alarms"
for f in alarms night2; do for s in $(seq 60); do python3 make_alarms.py --seed $s; python3 group.py $f.csv --by time,words | tail -1 | tr -d ,; done | awk -v f=$f '{h+=$2; if (!n++ || $4<a) a=$4; if ($4>b) b=$4} END {print f, "hidden in all runs:", h, "split:", a, "to", b}'; done
rm -r "$T"
