#!/usr/bin/env bash
# sign-in.sh FILE [SQL]: signs in to the database from outside, as the user shop, with the password in FILE. With no SQL it prints the prices.
PGPASSWORD=$(sed -n 's/^DB_PASSWORD=//p' "$1"); export PGPASSWORD
docker run --rm --network kind -e PGPASSWORD postgres:18 \
    psql -h db.greenleaf.example -d shop -U shop -c "${2:-select * from prices}"
