#!/bin/bash
# Builds the practice server new and starts it. Then: session.py dfz-d06-bookshop FILE.cmds
cd "$(dirname "$0")/../../../../labs/sales-report" || exit 1
docker rm -f dfz-d06-bookshop >/dev/null 2>&1
docker build -q -t dfz-d06-bookshop-server:1 . >/dev/null || exit 1
docker run -d --privileged --name dfz-d06-bookshop -h bookshop -p 20060:80 dfz-d06-bookshop-server:1 >/dev/null
for i in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
  docker exec dfz-d06-bookshop systemctl is-system-running 2>/dev/null | grep -qE 'running|degraded' && break; sleep 1
done
