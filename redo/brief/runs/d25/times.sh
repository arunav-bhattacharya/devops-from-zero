#!/bin/bash
# The time of each check of the lab, three runs each. bash times.sh TEMPORARY_FOLDER > times.log   The base image python:3.13-slim is on the computer before.
LAB=$(cd "$(dirname "$0")/../../../../labs/ci-pipeline" && pwd); T=$(mkdir -p "$1" && cd "$1" && pwd -P); rm -rf "$T/t"; mkdir "$T/t"; cp -R "$LAB/bookshop" "$T/t/shop"; cd "$T/t/shop"
export PYTHONDONTWRITEBYTECODE=1; trap 'docker rmi -f dfz-d25-times:ci >/dev/null 2>&1' EXIT
t() { n=$1; shift; for i in 1 2 3; do s=$(perl -MTime::HiRes=time -e 'print time'); eval "$@" >/dev/null 2>&1 || echo "FAILED: $*"; perl -MTime::HiRes=time -e 'printf "%-52s %.2f s\n", $ARGV[1], time-$ARGV[0]' "$s" "$n"; done; }
for v in 3.13 3.14; do uv venv -q --seed --python $v ../py$v; done
new='rm -rf ../env && uv venv -q --seed --python 3.14 ../env &&'
t "pip install, empty cache" "$new rm -rf ../cache && PIP_CACHE_DIR=../cache ../env/bin/pip install -r requirements-dev.txt"
t "pip install, full cache" "$new PIP_CACHE_DIR=../cache ../env/bin/pip install -r requirements-dev.txt"
t "the empty environment alone" "$new true"
du -sh ../cache | cut -f1
for v in 3.13 3.14; do ../py$v/bin/pip -q install -r requirements-dev.txt; done
t "ruff check ." "../py3.14/bin/ruff check . --no-cache"
t "pytest, Python 3.13" "../py3.13/bin/pytest -p no:cacheprovider"
t "pytest, Python 3.14" "../py3.14/bin/pytest -p no:cacheprovider"
t "docker build, no layer from before" "docker build --no-cache -t dfz-d25-times:ci ."
t "docker build, all layers from before" "docker build -t dfz-d25-times:ci ."
