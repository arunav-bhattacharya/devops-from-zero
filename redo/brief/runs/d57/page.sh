#!/bin/bash
# page.sh LABCOPY: what only the page needs: personal data with and without the processor, few traces, the own span of the task
R="$PWD/redo/brief/runs/d57"; cd "$1" || exit 1; t() { python3 "$R/trace.py" 20571 "$@"; }
o() { curl -s -A "Mozilla/5.0 (iPhone)" -X POST localhost:20570/orders/$1; }
ready() { for i in $(seq 40); do curl -s localhost:20570/ >/dev/null && break; sleep 1; done; sleep 4; o 1 >/dev/null; }
last() { sleep 8; id=$(t | grep '^trace' | tail -1 | cut -d' ' -f2); t "$id"; }
docker compose down >/dev/null 2>&1; docker compose up -d --build >/dev/null 2>&1; docker image prune -f --filter label=dfz=d57 >/dev/null; ready
echo "## the first span with the processor"; o 4905; last | sed -n 3,5p
echo "## the first span without it"; sed 's/processors: \[attributes.private\]/processors: []/' collector.yaml > collector-open.yaml; COLLECTOR=collector-open.yaml docker compose up -d collector >/dev/null 2>&1; sleep 5; o 4906; last | sed -n 3,5p
echo "## few traces: 100 good orders, one slow, one with an error"; COLLECTOR=collector-few.yaml docker compose up -d collector >/dev/null 2>&1; sleep 5
t | grep -c '^trace' ; t | grep '^trace' | cut -d' ' -f2 > old.txt
for n in $(seq 5001 5100); do o $n >/dev/null; done
docker compose exec -T ticket python fill.py 40000; curl -s -X POST localhost:20570/clean-up; sleep 1; o 5101
docker compose stop payment >/dev/null 2>&1; curl -s -o /dev/null -w 'order 5102: %{http_code}\n' -X POST localhost:20570/orders/5102; docker compose start payment >/dev/null 2>&1
echo "after 10 s:"; sleep 10; t | grep '^trace' | grep -v -f old.txt | wc -l; echo "after 60 s:"; sleep 50; t | grep '^trace' | grep -v -f old.txt > new.txt; wc -l < new.txt; sort -k7 -n new.txt | awk '{print $7, $3, "spans"}' | tail -4
echo "the trace with the error:"; t | grep -B9 'ERROR' | tail -12
echo "## the own span"; docker compose up -d collector >/dev/null 2>&1
python3 - <<'P'
s = open("ticket.py").read()
s = s.replace("import redis\n", "import redis\n", 1).replace("from flask import Flask\n", "from flask import Flask\nfrom opentelemetry import trace\n")
s = s.replace('app = Flask("ticket")\n', 'app = Flask("ticket")\ntracer = trace.get_tracer("ticket")\n')
s = s.replace('    store.set(f"order:{order}", json.dumps({**price, **seat}))\n', '''    with tracer.start_as_current_span("wait for a connection"):
        line = store.client()              # takes one of the four
    with line:                             # gives it back at the end
        line.set(f"order:{order}", json.dumps({**price, **seat}))
''')
open("ticket.py", "w").write(s)
P
docker compose up -d --build ticket >/dev/null 2>&1; docker image prune -f --filter label=dfz=d57 >/dev/null; ready
docker compose exec -T ticket python fill.py 40000; curl -s -X POST localhost:20570/clean-up; sleep 1; o 4902; sleep 8; t | tail -10
