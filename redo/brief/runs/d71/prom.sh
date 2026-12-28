#!/bin/bash
# The rule with offset 1w, tested with promtool of Prometheus v3.16.0
cd "$(dirname "$0")/../../../../labs/normal-or-not" || exit 1
L=../../redo/brief/runs/d71/prom.log
docker run --rm --name dfz-d71-prom -v "$PWD":/w:ro -w /w --entrypoint promtool prom/prometheus:v3.16.0 check rules one-week.yml > $L 2>&1
docker run --rm --name dfz-d71-prom -v "$PWD":/w:ro -w /w --entrypoint promtool prom/prometheus:v3.16.0 test rules one-week-test.yml >> $L 2>&1
cat $L
