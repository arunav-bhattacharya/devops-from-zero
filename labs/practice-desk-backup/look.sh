#!/bin/bash
# look.sh WORD: how often is this word on the disk of the live database?
# First in the file of the table medicine, then in the journal.
set -euo pipefail
ask="SELECT pg_relation_filepath('medicine')"
file=$(docker exec desk-live psql -qAt -c "$ask")
count() { docker exec desk-live bash -c "cat \$PGDATA/$2 | grep -ao '$1' | wc -l"; }
echo "in the file of the table: $(count "$1" "$file")"
echo "in the journal: $(count "$1" 'pg_wal/0*')"
