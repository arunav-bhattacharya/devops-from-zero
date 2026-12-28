#!/bin/bash
# The drill, the worked example and one question of the quiz. In a copy of the lab
cd "$(dirname "$0")/../../../.." || exit 1; T=$(mktemp -d); cp labs/alarm-storm/* "$T"; cd "$T" || exit 1
printf '%s\n' '02:00:00,web-5 does not answer' '02:00:30,db-1: disk is full' '02:01:10,web-5: shop program does not answer' '02:02:20,web-4 does not answer' > drill.csv
printf '%s\n' web disk web web > drill-causes.csv
echo "## the drill"; python3 group.py drill.csv --by time
echo "## the worked example"; python3 group.py ten.csv --by time,place,words --like 0.5
echo "## the lab"; cut -d, -f1 places.csv | sed 's/$/,dns-1/' > needs.csv; python3 group.py night2.csv --by time,place --places needs.csv; python3 group.py --by time,place,words --places needs.csv
echo "## likeness"; python3 - <<'P'
like = lambda a, b: (len(set(a.replace(":", "").split()) & set(b.replace(":", "").split())), len(set(a.replace(":", "").split()) | set(b.replace(":", "").split())))
c = "page check: /cart does not answer"
for x, y in ((c, "page check: /search does not answer"), (c, "payment check: bank does not answer"), (c, "web-17 does not answer"), ("file-1: disk is full", "file-2: disk is full")):
    n, m = like(x, y); print(f"{x} | {y}: {n} / {m} = {n / m:.2f}")
P
rm -r "$T"
