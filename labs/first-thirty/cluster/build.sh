#!/usr/bin/env bash
# Builds the three versions of the shop. 2.4 has the fault: it sends the bank a field with a new name.
# 2.5 is the repair of Tom. It waits longer for the bank, but Tom built it on 2.4, so the wrong name is still in it.
set -euo pipefail
cd "$(dirname "$0")"
docker build -q -t bookshop:2.3 --build-arg VERSION=2.3 --build-arg FIELD=amount --build-arg WAIT=2 .
docker build -q -t bookshop:2.4 --build-arg VERSION=2.4 --build-arg FIELD=total --build-arg WAIT=2 .
docker build -q -t bookshop:2.5 --build-arg VERSION=2.5 --build-arg FIELD=total --build-arg WAIT=10 .
