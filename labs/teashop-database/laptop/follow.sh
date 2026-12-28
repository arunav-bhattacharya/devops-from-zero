#!/bin/bash
# The start of db2. The first time, it copies all files of db1. After that, it follows the journal of db1.
set -e
if [ ! -s "$PGDATA/PG_VERSION" ]; then
  until pg_basebackup -h db1 -D "$PGDATA" -R -c fast; do sleep 1; done
  chmod 700 "$PGDATA"
fi
exec postgres -c cluster_name=db2 -c synchronous_standby_names=
