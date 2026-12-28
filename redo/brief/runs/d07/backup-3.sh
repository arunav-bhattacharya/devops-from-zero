#!/bin/bash
set -euo pipefail
export PATH=/opt/bookshop/bin:/usr/bin:/bin

cd /srv/backup
shop-export shop.new
test -s shop.new
mv shop.new shop.dump
echo "backup done"
