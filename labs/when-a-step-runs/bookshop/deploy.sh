#!/usr/bin/env bash
# Stops the old version of the shop, starts the new one, and asks it for a page.
# This is a practice deploy: the server is the machine of the job itself.
set -eu
version=${1:-}
server=${SERVER:-shop}
if [ "${BREAK:-false}" = true ]; then
  server=test       # nobody buys books on the test server
  unset DISCOUNT    # the new version needs this setting, so it stops
fi

mkdir -p server
tar -xzf "bookshop${version:+-$version}.tar.gz" -C server
echo "Server: $server. The old version stops."
echo "The new version starts${version:+: $version}."
python3 server/app.py 2> shop.log &
shop=$!
trap 'kill $shop 2>/dev/null || true' EXIT

for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15; do
  sleep 1
  kill -0 $shop 2>/dev/null || break
  if curl -fs "http://localhost:${SHOP_PORT:-8000}" > page.txt; then
    echo "The shop answers."
    exit 0
  fi
done
tail -n 1 shop.log
echo "The shop does not answer."
exit 1
