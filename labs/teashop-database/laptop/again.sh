#!/usr/bin/env bash
# Remove the two databases, and start them again with three orders. After each change of the main copy, begin here.
cd "$(dirname "$0")"
docker compose down -v > /dev/null 2>&1
out=$(docker compose up -d --build --wait 2>&1) || { echo "$out" | tail -5; echo "the databases did NOT start"; exit 1; }
for _ in $(seq 30); do
  [ "$(docker exec teashop-db1 psql -qAt -c "SELECT sync_state FROM pg_stat_replication;" 2> /dev/null)" = sync ] &&
    { echo "db1 takes orders, db2 follows"; exit 0; }
  sleep 1
done
echo "db2 does NOT follow. Look at: docker logs teashop-db2"
exit 1
