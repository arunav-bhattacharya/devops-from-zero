#!/bin/bash
# db1 lets a second Postgres copy it. Postgres runs this file one time, when it makes a new database.
echo "host replication all all scram-sha-256" >> "$PGDATA/pg_hba.conf"
