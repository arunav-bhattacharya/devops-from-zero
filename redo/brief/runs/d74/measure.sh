#!/bin/bash
# How long is the way back? Two sizes of the table medicine, the old way (pg_dump, pg_restore) and the new way (base copy and journal), three times each.
# Then the same base copy with more and more journal after it. Writes measure.log.
cd "$(dirname "$0")"; exec > measure.log 2>&1
P=dfz-d74-$$-m; I=$P-db:1; L=../../../../labs/practice-desk-backup
clean() { docker rm -f -v $P-live $P-second; docker volume rm $P-data $P-archive $P-base $P-restore; } > /dev/null 2>&1
trap 'clean; docker rmi $I > /dev/null 2>&1' EXIT; clean
docker build -q -t $I --label dfz=d74 $L > /dev/null
df -h . | tail -1 > /dev/null
docker info --format 'Docker {{.ServerVersion}}, {{.NCPU}} processors, {{.MemTotal}} bytes of memory'
docker run -d --name $P-live -e POSTGRES_PASSWORD=x -e POSTGRES_DB=practice -e PGDATABASE=practice -v $P-data:/var/lib/postgresql -v $P-archive:/archive -v $P-base:/base $I \
  postgres -c archive_mode=on -c 'archive_command=test ! -f /archive/%f && cp %p /archive/%f' -c archive_timeout=60 -c max_wal_size=1GB > /dev/null
until docker exec $P-live psql -h 127.0.0.1 -c 'SELECT count(*) FROM medicine' > /dev/null 2>&1; do sleep 1; done
q() { docker exec $P-live psql -qAt -c "$1"; }
now() { python3 -c 'import time; print(time.time())'; }
T() { local a b; a=$(now); "$@" > /dev/null 2>&1; b=$(now); python3 -c "print(f'{$b-$a:.1f}')"; }
back() { # NAME: a second database from the base copy and the whole journal; time until it takes work
  docker rm -f -v $P-second > /dev/null 2>&1; docker volume rm $P-restore > /dev/null 2>&1
  docker run -d --name $P-second -e PGDATA=/restore/data -e PGDATABASE=practice -v $P-restore:/restore -v $P-base:/base:ro -v $P-archive:/archive:ro $I \
    bash -c "cp -r /base/$1 /restore/data; touch /restore/copied /restore/data/recovery.signal; exec postgres -c 'restore_command=cp /archive/%f %p'"
  until [ "$(docker exec $P-second psql -qAt -c 'SELECT pg_is_in_recovery()' 2>/dev/null)" = f ]; do sleep 0.2; done; }
room() { local g; g=$(docker run --rm nginx:1.28 df -k / | awk 'END {print int($4/1048576)}'); [ "$g" -ge "$1" ] || { echo "only $g GB free on the disk of Docker, $1 needed: stop"; exit 1; }; }
room 14
for n in 100000 1000000 10000000; do
  q "DROP INDEX medicine_patient; TRUNCATE medicine RESTART IDENTITY; INSERT INTO medicine (patient, name) SELECT 'patient-' || substr(md5(n::text), 1, 8), (ARRAY['Ibuprofen','Metformin','Cetirizine','Insulin','Amoxicillin','Omeprazole','Salbutamol','Vitamin D'])[1 + n % 8] FROM generate_series(1, $n) n; CREATE INDEX medicine_patient ON medicine (patient)"
  q "VACUUM ANALYZE medicine"; q CHECKPOINT; q "SELECT pg_switch_wal()" > /dev/null; sleep 3
  docker exec $P-live sh -c 'rm -rf /base/n*'; echo; echo "## $n rows, database $(q "SELECT pg_size_pretty(pg_database_size('practice'))")"
  for r in 1 2 3; do room 6
    q "SELECT pg_switch_wal()" > /dev/null; sleep 2; docker exec $P-live sh -c 'rm -f /archive/0*'      # the disk: only the newest base copy needs its journal
    a=$(T docker exec $P-live pg_dump -Fc -f /base/old.dump practice); docker exec $P-live createdb old
    b=$(T docker exec $P-live pg_restore -d old /base/old.dump); c=$(docker exec $P-live psql -d old -qAt -c 'SELECT count(*) FROM medicine'); docker exec $P-live dropdb old
    s=$(docker exec $P-live du -h /base/old.dump | cut -f1); docker exec $P-live rm -rf /base/n$n
    d=$(T docker exec $P-live pg_basebackup -D /base/n$n -c fast); e=$(T back n$n); f=$(docker exec $P-second psql -qAt -c 'SELECT count(*) FROM medicine')
    echo "run $r: dump $a s ($s), load the dump $b s ($c rows) | base copy $d s ($(docker exec $P-live du -sh /base/n$n | cut -f1)), way back $e s ($f rows)"
  done
done
echo; echo "## the same base copy, more journal after it"; docker exec $P-live sh -c "rm -rf /base/n* /archive/0*"; docker exec $P-live pg_basebackup -D /base/j -c fast; done0=$(docker exec $P-live sh -c 'ls /archive | wc -l')
for k in 0 1 2; do room 6
  if [ $k -gt 0 ]; then for i in $(seq 1 10); do q "UPDATE medicine SET written_at = now() WHERE id BETWEEN $((k*1000000+i*100000)) AND $((k*1000000+i*100000+99999))"; done; fi
  w=$(q "SELECT pg_walfile_name(pg_current_wal_insert_lsn())"); q "INSERT INTO restore_mark VALUES ('m$k')"; q "SELECT pg_switch_wal()" > /dev/null; until docker exec $P-live test -f /archive/$w; do sleep 1; done
  m=$(docker exec $P-live sh -c 'ls /archive | wc -l'); for r in 1 2 3; do e=$(T back j); echo "$k million changed rows, $((m-done0)) pieces of 16 MB, run $r: way back $e s, redo: $(docker logs $P-second 2>&1 | grep -o 'redo done.*' | cut -c1-110)"; done
done
echo; echo "## size of a quiet piece"; q "INSERT INTO restore_mark VALUES ('quiet')"; w=$(q "SELECT pg_walfile_name(pg_current_wal_insert_lsn())"); q "SELECT pg_switch_wal()" > /dev/null; sleep 4; docker exec $P-live sh -c "ls -l /archive/$w | cut -d' ' -f5; gzip < /archive/$w | wc -c"
