#!/bin/bash
# Builds the server of the Bookshop inside the image: users, folders,
# orders, and the nine nights that went wrong. It runs one time, as root.
set -e
useradd -m -s /bin/bash -G adm,sudo victor
useradd -r -s /usr/sbin/nologin report
echo 'victor ALL=(ALL) NOPASSWD: ALL' > /etc/sudoers.d/victor
mkdir -p /srv/shop
install -d -o report -g report /srv/reports

# The orders: day, book, copies. The numbers are the same on each computer.
awk 'BEGIN {
  split("The Winter Harbour|Bread and Salt|A Map of Rain|Small Boats|The Last Tram", b, "|")
  split("3|14|9|6|9", first, "|")
  for (d = 1; d <= 30; d++) for (i = 1; i <= 5; i++)
    printf "2026-11-%02d,%s,%d\n", d, b[i], 5 + (d * i * 7) % 11
  for (i = 1; i <= 5; i++) printf "2026-12-01,%s,%d\n", b[i], first[i]
  for (d = 2; d <= 31; d++) for (i = 1; i <= 5; i++)
    printf "2026-12-%02d,%s,%d\n", d, b[i], (i == 1 ? 40 : 5) + (d * i * 7) % 11
  for (d = 1; d <= 31; d++) for (i = 1; i <= 5; i++)
    printf "2027-01-%02d,%s,%d\n", d, b[i], 5 + (d * i * 5) % 11
}' > /srv/shop/orders.csv

night() { runuser -u report -- /usr/local/bin/sales-report; }
log=/var/log/sales-report.log
install -o report -g report -m 644 /dev/null "$log"

echo 2026-11-30 > /srv/shop/today; night >> "$log" 2>&1
touch -d '2026-11-30 23:30' /srv/reports/sales-2026-11.csv

# The first of December, 15:12: Victor starts the report with sudo.
echo 2026-12-01 > /srv/shop/today
runuser -u victor -- sudo /usr/local/bin/sales-report
touch -d '2026-12-01 15:12' /srv/reports/sales-2026-12.csv

# The nine nights after that: the job runs as its own user, report.
for d in 01 02 03 04 05 06 07 08 09; do
  echo "2026-12-$d" > /srv/shop/today
  night >> "$log" 2>&1 || true
done
echo 2026-12-10 > /srv/shop/today

echo "30 23 * * * report /usr/local/bin/sales-report >> $log 2>&1" \
  > /etc/cron.d/sales-report
ln -s /srv/reports /var/www/html/reports
sed -i 's/^worker_processes.*/worker_processes 1;/' /etc/nginx/nginx.conf
