#!/bin/bash
# What the page says beside the film: the first seconds, other limits, an old list, a second list. In a copy of the lab
cd "$(dirname "$0")/../../../.." || exit 1; T=$(mktemp -d); cp labs/alarm-storm/* "$T"; cd "$T" || exit 1
run() { echo "\$ $1"; bash -c "$1"; }
echo "## the first 20 seconds"; run "head -n 24 alarms.csv > early.csv"; run "tail -n 1 early.csv"; run "python3 group.py early.csv --by time,place"
echo "## until the alarm of the box"; run "head -n 187 alarms.csv > early.csv"; run "python3 group.py early.csv --by time,place,words"
echo "## other pauses"; for g in 5 10 20 40 60 120; do echo "gap $g: $(python3 group.py --by time,place,words --gap $g | tail -2 | tr '\n' ' ') | ten: $(python3 group.py ten.csv --by time --gap $g | tail -2 | tr '\n' ' ')"; done
echo "## other limits"; for l in 0.3 0.4 0.5 0.6 0.7 0.8; do echo "like $l: $(python3 group.py --by time,place,words --like $l | tail -2 | tr '\n' ' ')"; done
echo "## an old list: mail-1 to mail-3 stood in rack-7 last year"; run "sed -E 's/^(mail-[123]),rack-2/\1,rack-7/' places.csv > old-places.csv"; run "python3 group.py --by time,place,words --places old-places.csv"
echo "## words with no place"; run "python3 group.py --by time,words"; run "python3 group.py night2.csv --by time,words"
echo "## a second list: who needs whom"; run "cut -d, -f1 places.csv | sed 's/\$/,dns-1/' > needs.csv"; run "head -n 3 needs.csv"; run "python3 group.py night2.csv --by time,place --places needs.csv"; run "python3 group.py --by time,place,words --places needs.csv"
echo "## alarms for each rack"; run "tr -d : < night2.csv | cut -d' ' -f1 | cut -d, -f2 | sort -u | wc -l"
echo "## the longest pause between two alarms"; for f in ten alarms night2; do awk -F'[:,]' -v f=$f '{t=$1*3600+$2*60+$3; if (NR>1 && t-p>m) m=t-p; p=t} END {print f, m, "seconds"}' $f.csv; done
echo "## alarms of one minute"; run "cut -c1-5 alarms.csv | sort | uniq -c"
echo "## causes"; for f in ten alarms night2; do echo "$f"; sort $f-causes.csv | uniq -c; done
rm -r "$T"
