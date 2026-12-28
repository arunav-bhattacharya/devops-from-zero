#!/bin/bash
# oldphone.sh: the new page in a real old browser. It runs in the network of shop-new, so the page is on localhost, as crypto.randomUUID needs.
here=$(cd "$(dirname "$0")" && pwd)
for i in seleniarm/standalone-chromium:4.0.0-beta-1-20210215; do
  docker pull -q "$i" 2>&1 | tail -1; docker image inspect "$i" >/dev/null 2>&1 || continue
  docker run --rm --network container:dfz-d76-wheelhouse-canary-shop-new-1 -v "$here/oldphone.py":/tmp/oldphone.py:ro --entrypoint python3 "$i" /tmp/oldphone.py && { docker rmi "$i" >/dev/null; break; }
  docker rmi "$i" >/dev/null
done
