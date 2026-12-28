#!/usr/bin/env bash
# One full try: new databases, the watcher, the shop for 20 seconds, and after 5 seconds db1 stops.
#   ./try.sh dead [option of shop.py]     db1 dies at once
#   ./try.sh worst [option of shop.py]    db1 dies between the saving and the answer
#   ./try.sh silent [option of shop.py]   db1 loses its network, so it says nothing
cd "$(dirname "$0")"
how=${1:-dead}; shift || true
case $how in
  dead) stop="docker kill teashop-db1";;
  worst) stop="./worst-moment.sh";;
  silent) stop="docker network disconnect teashop-inside teashop-db1; docker network disconnect teashop-door teashop-db1";;
  *) echo "dead, worst or silent?"; exit 2;;
esac
./again.sh || exit 1
./takeover.sh > takeover.log &
watcher=$!
(sleep 5; eval "$stop" > /dev/null) &
echo "--- the shop"
docker exec teashop-shop timeout 40 python shop.py 20 "$@"
[ $? = 124 ] && echo "the shop still waits after 40 seconds, so I stop it"
wait $watcher
echo "--- the watcher"
cat takeover.log
