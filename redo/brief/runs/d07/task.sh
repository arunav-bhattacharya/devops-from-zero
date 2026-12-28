#!/bin/bash
set -euo pipefail
trap 'echo "FAILED in line $LINENO" >&2' ERR
export PATH=/opt/bookshop/bin:/usr/bin:/bin
day=$(date +%F)

cd /srv/backup
shop-export shop.new
test -s shop.new
mv shop.new "shop-$day.dump"
scp -i ~/.ssh/backup_key "shop-$day.dump" copies@archive:
find . -name 'shop-*.dump' -mtime +7 -delete
echo "backup done"
