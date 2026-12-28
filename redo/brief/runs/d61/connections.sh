#!/bin/bash
# PostgreSQL 18 with its default of 100 connections. A program with the name sales-report opens connections and does not close them.
N=dfz-d61-db; trap "docker rm -fv $N >/dev/null 2>&1" EXIT
docker run -d --name $N -e POSTGRES_PASSWORD=example postgres:18 >/dev/null; sleep 6
q() { docker exec $N psql -h 127.0.0.1 -U "$1" -At -F ' | ' -c "$2" 2>&1; }
docker exec $N psql -U postgres -qc "create role shop login" -c "show max_connections" -c "show superuser_reserved_connections" -At
docker exec $N bash -c 'echo "host all all 127.0.0.1/32 trust" > /var/lib/postgresql/18/docker/pg_hba.conf; echo "local all all trust" >> /var/lib/postgresql/18/docker/pg_hba.conf'; docker exec $N psql -U postgres -qAtc "select pg_reload_conf()"
docker exec -d $N bash -c 'for i in $(seq 97); do PGAPPNAME=sales-report psql -h 127.0.0.1 -U shop -d postgres -c "select pg_sleep(120)" >/dev/null 2>&1 & done; wait'; sleep 5
echo "--- a new connection of the shop"; q shop "select 1"
echo "--- who holds the connections (a superuser still gets in)"; q postgres "select application_name, count(*) from pg_stat_activity where backend_type = 'client backend' group by 1 order by 2 desc"
docker exec -d $N bash -c 'for i in 1 2 3; do psql -h 127.0.0.1 -U postgres -c "select pg_sleep(60)" >/dev/null 2>&1 & done; wait'; sleep 2
echo "--- after three more connections of the superuser"; q shop "select 1"
echo "--- processor"; docker stats --no-stream --format '{{.CPUPerc}}' $N
echo "--- log"; docker logs $N 2>&1 | grep -a FATAL | sed 's/^[^F]*//' | sort | uniq -c
