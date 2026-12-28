#!/bin/bash
# The two databases of the orders: db-test and db-prod, in one network.
#   ./databases.sh start     makes them and fills them
#   ./databases.sh stop      removes them
set -euo pipefail
case "${1-}" in
  start)
    docker network create tea-mail > /dev/null
    for db in db-test db-prod; do
      docker run -d --name "$db" --network tea-mail -e POSTGRES_HOST_AUTH_METHOD=trust postgres:18 > /dev/null
    done
    for db in db-test db-prod; do
      until docker exec "$db" pg_isready -q -h 127.0.0.1 -U postgres; do sleep 1; done
      docker exec "$db" psql -q -U postgres -c 'create table orders (number int primary key, name text, item text)'
    done
    # test: one practice order for each number. prod: the orders of real customers
    docker exec db-test psql -q -U postgres -c "insert into orders select n, 'Test Testman', 'one test product' from generate_series(1, 9999) n"
    docker exec db-prod psql -q -U postgres -c "insert into orders values (1249, 'Anna Lind', 'Green tea, 12 euros'), (1250, 'Frank Weber', 'Earl Grey tea, 40 euros'), (1251, 'Omar Haddad', 'Mint tea, 18 euros')"
    echo "db-test and db-prod are ready" ;;
  stop)
    docker rm -f -v db-test db-prod
    docker network rm tea-mail ;;
  *) echo "Use: ./databases.sh start or ./databases.sh stop"; exit 2 ;;
esac
