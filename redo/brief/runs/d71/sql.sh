#!/bin/bash
# One line for each hour from a table of orders, with and without the empty hours. PostgreSQL 18
cd "$(dirname "$0")" || exit 1
N=dfz-d71-db; trap 'docker rm -f $N >/dev/null 2>&1' EXIT
docker run -d --name $N -e POSTGRES_HOST_AUTH_METHOD=trust --network none postgres:18 >/dev/null
for n in $(seq 40); do docker exec $N psql -h 127.0.0.1 -U postgres -c 'select 1' >/dev/null 2>&1 && break; sleep 1; done
{ docker exec -i $N psql -h 127.0.0.1 -U postgres -At <<'S'
CREATE TABLE orders (id int, created timestamp);
INSERT INTO orders VALUES (1,'2026-10-04 02:10'),(2,'2026-10-04 02:40'),(3,'2026-10-04 04:05');
\echo -- only GROUP BY
SELECT date_trunc('hour', created), count(*) FROM orders GROUP BY 1 ORDER BY 1;
\echo -- with all hours
SELECT to_char(h, 'YYYY-MM-DD Dy HH24:MI') || ',' || count(o.id)
FROM generate_series(timestamp '2026-10-04 02:00',
                     timestamp '2026-10-04 04:00',
                     interval '1 hour') AS h
LEFT JOIN orders o ON date_trunc('hour', o.created) = h
GROUP BY h ORDER BY h;
S
} > sql.log 2>&1
cat sql.log
