#!/usr/bin/env bash
# The watcher: it stands for the part of the cloud that changes to the second copy.
# From the place of db2, it asks db1 each second. After three missing answers, it does the change: db1 off, db2 up, the name to db2.
cd "$(dirname "$0")"
say() { echo "$(date +%H:%M:%S) $1"; }

docker exec teashop-db2 true || { echo "db2 is NOT there. Run ./again.sh first"; exit 1; }
say "I ask db1 each second"
missing=0
for _ in $(seq 300); do
  if docker exec teashop-db2 pg_isready -q -h db1 -t 1 2> /dev/null; then
    missing=0
  else
    missing=$((missing + 1))
    say "db1 gives no answer ($missing)"
  fi
  [ "$missing" = 3 ] && break
  sleep 1
done
[ "$missing" = 3 ] || { say "db1 was good for all this time"; exit 0; }

docker kill teashop-db1 > /dev/null 2>&1
say "db1 is off"
docker exec teashop-db2 psql -qAt -c "SELECT pg_promote();" > /dev/null || { say "db2 does NOT take over"; exit 1; }
say "db2 takes orders"
docker network connect --alias teashop-db --ip 172.31.79.12 teashop-door teashop-db2
say "the name teashop-db leads to db2"
