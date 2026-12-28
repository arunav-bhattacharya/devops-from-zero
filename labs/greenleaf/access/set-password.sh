#!/usr/bin/env bash
# set-password.sh FILE: gives the user shop the password in FILE, and ends each open session with the old one.
# The password goes through a pipe. So it does not stand in the list of commands or in the list of processes.
set -e
P=$(sed -n 's/^DB_PASSWORD=//p' "$1"); [ -n "$P" ] || { echo "no DB_PASSWORD in $1"; exit 1; }
set -o pipefail
answer=$(printf '%s\n%s\n' "$P" "$P" | docker exec -i db psql -U postgres -d shop -q -c '\password shop' 2>&1) || { echo "$answer"; exit 1; }
echo "select count(pg_terminate_backend(pid)) || ' open sessions ended' from pg_stat_activity where usename = 'shop'" | "$(dirname "$0")/admin.sh"
echo "The user shop has a new password."
