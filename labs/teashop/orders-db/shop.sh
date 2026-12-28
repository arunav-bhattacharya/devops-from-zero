#!/bin/bash
# A very small shop. It reads shop.env for each order, so a new DB_HOST works at once.
#   ./shop.sh order 1042 "Green tea"     writes an order into the database of shop.env
#   ./shop.sh list                       shows the orders of the database of shop.env
#   ./shop.sh list tea-db-...            shows the orders of another database
set -euo pipefail
cd "$(dirname "$0")"
source ./shop.env
host="$DB_HOST"
[ "$1" = list ] && host="${2:-$DB_HOST}"

# The shop makes its table if it is not there. So a new, empty database gives no error.
table='create table if not exists orders (number int primary key, tea text);'
case "$1" in
  order) sql="$table insert into orders values ($2, '$3');" ;;
  list)  sql="$table select number, tea from orders order by number;" ;;
esac

docker run --rm --network tea-net -e PGPASSWORD="${PGPASSWORD:-practice-only}" -e PGOPTIONS="-c client_min_messages=warning" \
  postgres:18 psql -h "$host" -U postgres -q -c "$sql"
