#!/bin/bash
# The newest copy of the orders is not older than one day, and it comes back in an empty Redis.
. checks/lib.sh
file=$(find backup -name 'orders-*.rdb' -mtime -1 2> /dev/null | sort | tail -1)
[ -n "$file" ] || stop "there is no copy from the last 24 hours"
name=final-restore
docker rm -f $name > /dev/null 2>&1; trap 'docker rm -f $name > /dev/null 2>&1' EXIT
docker create --name $name redis:8.10.3 > /dev/null || stop "Docker does not answer"
docker cp -q "$file" $name:/data/dump.rdb && docker start $name > /dev/null
for try in 1 2 3 4 5 6 7 8; do
  orders=$(docker exec $name redis-cli get orders) && [ -n "$orders" ] && break
  sleep 1
done
[ "${orders:-0}" -gt 0 ] || stop "the copy has no orders"
echo "the newest copy came back, with $orders orders"
