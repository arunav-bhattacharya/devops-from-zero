#!/bin/bash
# Which programs load a library from /etc/ld.so.preload?
# Run it only in a container: it changes a file of the system.
sleep 600 & old=$!
ls /lib/*/libresolv.so.2 > /etc/ld.so.preload
sleep 600 & new=$!
sleep 1
echo "old: $(grep -c libresolv /proc/$old/maps)"
echo "new: $(grep -c libresolv /proc/$new/maps)"
