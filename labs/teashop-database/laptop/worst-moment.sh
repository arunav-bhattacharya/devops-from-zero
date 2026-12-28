#!/usr/bin/env bash
# Stop db1 at the worst moment: db1 and db2 have the order, but the shop has no answer yet.
# For this, db2 sleeps for one second. The order lies in front of its door, and db1 waits for its yes.
docker pause teashop-db2 > /dev/null
sleep 1
docker kill teashop-db1 > /dev/null
docker unpause teashop-db2 > /dev/null
echo "db1 stopped between the saving and the answer"
