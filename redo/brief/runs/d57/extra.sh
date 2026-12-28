#!/bin/bash
# extra.sh LABCOPY: the box of part 4 (price with no opentelemetry-instrument), the wrong protocol, and two more runs of the sampling
R="$PWD/redo/brief/runs/d57"; cd "$1" || exit 1; t() { python3 "$R/trace.py" 20571 "$@"; }; o() { curl -s -X POST localhost:20570/orders/$1; }
docker compose down >/dev/null 2>&1; docker compose up -d --build >/dev/null 2>&1; docker image prune -f --filter label=dfz=d57 >/dev/null; sleep 12; o 1; sleep 3
echo "## the size of the images and the program that comes with OpenTelemetry"; docker images --format '{{.Repository}}:{{.Tag}} {{.Size}}' | grep -E 'dfz-d57|contrib|jaeger|redis:8.10.3'; docker compose exec -T ticket opentelemetry-bootstrap -a requirements | grep -E 'flask|requests|redis'
echo "## price without the word"; cp compose.yaml keep.yaml; sed -i '' 's/opentelemetry-instrument python price/python price/' compose.yaml; docker compose up -d price >/dev/null 2>&1; sleep 6; o 4908; sleep 8; t | tail -9
cp keep.yaml compose.yaml; echo "## a wrong setting: the shop works, no trace comes"; n=$(t | grep -c '^trace'); sed -i '' 's/PROTOCOL: http.protobuf/PROTOCOL: grpc/' compose.yaml; docker compose up -d ticket >/dev/null 2>&1; sleep 12; o 4909; sleep 8; echo "new traces of ticket: $(( $(t | grep -c '^trace') - n ))"; docker compose logs --no-log-prefix ticket | grep -E 'RuntimeError|Failed' | sort -u
cp keep.yaml compose.yaml; docker compose up -d >/dev/null 2>&1; COLLECTOR=collector-few.yaml docker compose up -d collector >/dev/null 2>&1; sleep 12
for r in 1 2; do t | grep '^trace' | cut -d' ' -f2 > old.txt; for n in $(seq 5001 5100); do o $n >/dev/null; done; sleep 55; echo "## sampling, run $r: of 100 good orders, kept: $(t | grep '^trace' | grep -v -f old.txt | wc -l)"; done
