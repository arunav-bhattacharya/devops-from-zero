#!/usr/bin/env bash
# admin.sh: runs SQL as the owner of the database. It works only on the computer of the database, so it needs no password.
docker exec -i db psql -U postgres -d shop -q -t -A "$@"
