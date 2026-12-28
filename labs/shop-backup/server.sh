#!/bin/bash
# Builds the state of the story inside the image. It runs one time, as root.
set -euo pipefail
useradd -m -s /bin/bash -G adm zoe
useradd -m -s /bin/bash copies
echo 'copies:practice' | chpasswd      # a practice password, only for this lab

# The tools of the company have a folder of their own. A login adds it to PATH.
# shellcheck disable=SC2016
echo 'PATH="/opt/bookshop/bin:$PATH"' > /etc/profile.d/bookshop.sh

install -d /srv/shop
install -d -o zoe -g zoe /srv/backup

# The database: 4,120 orders. The numbers are the same on each computer.
sqlite3 /srv/shop/shop.db "
  CREATE TABLE orders (id INTEGER PRIMARY KEY, book TEXT, copies INTEGER);
  WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 4120)
  INSERT INTO orders SELECT i, CASE i % 5
    WHEN 0 THEN 'The Winter Harbour' WHEN 1 THEN 'Bread and Salt'
    WHEN 2 THEN 'A Map of Rain' WHEN 3 THEN 'Small Boats'
    ELSE 'The Last Tram' END, 1 + i % 3 FROM n;"

# cron starts the script each night at two. Only the output goes into the log.
echo '0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log' | crontab -u zoe -

# The eleven nights: the script starts with the PATH of cron.
cd /home/zoe
for _ in 1 2 3 4 5 6 7 8 9 10 11; do
  runuser -u zoe -- env -i PATH=/usr/bin:/bin ./backup.sh >> backup.log 2> /dev/null
done
chown -R zoe:zoe /home/zoe
