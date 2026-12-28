#!/bin/bash
# the evening of Sam: 20 places, full; 40 places, works, full again; the report stops, the shop works. evening.sh TAG
cd "$(dirname "$0")" || exit; R=$PWD; T=${1:-m2}; cd ../../../../labs/night-assistant || exit
export COMPOSE_PROJECT_NAME=dfz-d70; O=$R/evening-$T; mkdir -p "$O"; exec > "$O/run.log" 2>&1
trap 'docker compose down -v --rmi local; docker image prune -f --filter label=dfz=d70' EXIT
as() { docker compose exec -T -e PGPASSWORD=practice-only -e PGAPPNAME=$1 database psql -h localhost -U "$1" -d bookshop -c "$2"; }
save() { for s in shop report database; do docker compose logs --no-log-prefix $s > "$O/$1-$s.log" 2>&1; done; ./count.sh > "$O/$1-connections.txt" 2>&1; }
now() { echo; echo "== $(date -u +%T) $*"; }
docker compose build -q shop; docker compose up -d; now up; sleep 240
now full; save one; cat "$O/one-connections.txt"
as shop "SELECT 1"; as admin "SELECT 'admin gets in'"
now rights
as assistant "SELECT customer FROM orders"; as assistant "DELETE FROM orders"
as assistant "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE application_name='report' LIMIT 1"
as assistant "ALTER SYSTEM SET max_connections = 40"; as assistant "CREATE TABLE x (a int)"
as assistant "SELECT usename, application_name, state, query FROM pg_stat_activity WHERE application_name='report' LIMIT 1"
for x in max_connections reserved_connections superuser_reserved_connections; do as assistant "SHOW $x"; done
sleep 235
now more places; PLACES=40 docker compose up -d database; now restarted
for i in $(seq 1 40); do sleep 10; date -u +%T; docker compose logs --no-log-prefix --tail 1 shop; ./count.sh | grep report; done
now full again; save two; cat "$O/two-connections.txt"
now decision; docker compose stop report; now stopped; sleep 12; docker compose logs --no-log-prefix --tail 5 shop; ./count.sh; save three
now end
