#!/bin/bash
# Brings the newest base copy and the journal back into a new container,
# looks at the result, and says GREEN or RED with the reason.
set -euo pipefail
MAX_LOST=${MAX_LOST:-300}     # seconds: how much work may be lost
MAX_TIME=${MAX_TIME:-3600}    # seconds: how long the way back may take
LOG=restore-test.log
mark="test-$(date +%s)"

live() { docker exec desk-live psql -qAt -c "$1"; }
back() { docker exec desk-test psql -qAt -c "$1" 2>/dev/null; }
end() {
  echo "$(date '+%Y-%m-%d %H:%M') $1" | tee -a "$LOG"
  docker rm -f -v desk-test > /dev/null 2>&1 || true
  [[ $1 == GREEN* ]] && exit 0
  exit 1    # an exit code that is not 0: here the call for help begins
}
trap 'end "RED the script stopped at line $LINENO"' ERR
docker rm -f -v desk-test > /dev/null 2>&1 || true

# 1. Write a mark into the live database, and wait until the archive has it.
live "INSERT INTO restore_mark (mark) VALUES ('$mark')"
rows=$(live "SELECT count(*) FROM medicine")
piece=$(live "SELECT pg_walfile_name(pg_current_wal_insert_lsn())")
t0=$(date +%s)
until docker exec desk-live test -f "/archive/$piece"; do
  (( $(date +%s) - t0 < MAX_LOST )) ||
    end "RED the journal did not reach the archive in $MAX_LOST s"
  sleep 1
done

# 2. Build a second database from the newest base copy and the journal.
t0=$(date +%s)
docker run -d --name desk-test -e PGDATA=/restore/data -e PGDATABASE=practice \
  -v desk-base:/base:ro -v desk-archive:/archive:ro desk-db:1 bash -c '
    cp -r "$(ls -td /base/*/ | head -1)" /restore/data
    touch /restore/data/recovery.signal
    exec postgres -c "restore_command=cp /archive/%f %p"' > /dev/null
until [ "$(back 'SELECT pg_is_in_recovery()')" = f ]; do
  (( $(date +%s) - t0 < MAX_TIME )) ||
    end "RED no database after $MAX_TIME s"
  [ "$(docker inspect -f '{{.State.Running}}' desk-test)" = true ] ||
    end "RED the second database stopped: $(docker logs desk-test 2>&1 | tail -1)"
  sleep 1
done
took=$(( $(date +%s) - t0 ))

# 3. Look into it.
[ "$(back "SELECT count(*) FROM restore_mark WHERE mark = '$mark'")" = 1 ] ||
  end "RED the mark is not there: a piece is missing"
found=$(back "SELECT count(*) FROM medicine")
(( found >= rows )) || end "RED $found medicines came back, live has $rows"
end "GREEN $found medicines, the mark is there, $took s"
