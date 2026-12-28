#!/bin/sh
# Starts one web server: the shop, nginx in front of it, and a firewall for the port of the database.
set -e
mkdir -p /data
cp /shop/orders-before.txt /data/orders.txt
if [ "$1" = new ]; then
    nc -lk -p 5432 >/dev/null 2>&1 &                      # a stand-in for the database
    iptables -A INPUT -p tcp --dport 5432 ! -i lo -j DROP  # nobody outside gets an answer
fi
python3 /shop/shop.py serve "$1" &
exec nginx -g 'daemon off;'
