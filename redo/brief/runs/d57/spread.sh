# spread.sh LABCOPY N RUNS [WORKERS]: how long does the order 4902 wait, one line for each run
cd "$1"; export WORKERS=${4:-4}; docker compose up -d --build >/dev/null 2>&1; docker image prune -f --filter label=dfz=d57 >/dev/null; sleep 6; curl -s -X POST localhost:20570/orders/1 >/dev/null
for i in $(seq $3); do docker compose exec -T ticket python fill.py $2 >/dev/null; curl -s -X POST localhost:20570/clean-up >/dev/null; sleep 1; curl -s -X POST localhost:20570/orders/4902 >/dev/null
 for k in $(seq 90); do [ "$(docker compose logs ticket | grep -c 'clean-up done')" = $i ] && break; sleep 1; done
 echo "workers $WORKERS, $2 carts, run $i, load $(uptime | sed 's/.*averages: //'): $(docker compose logs --no-log-prefix ticket | grep -E 'sold|done' | tail -2 | jq -r '.event + " " + (.ms|tostring)' | tr '\n' ' ')"; done
