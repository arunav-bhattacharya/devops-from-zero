# wait3.sh LABCOPY: the wait before the store, three runs with one piece and three with pieces of 100
cd "$1"; T="python3 $OLDPWD/redo/brief/runs/d57/trace.py"; docker compose up -d --build >/dev/null 2>&1; docker image prune -f --filter label=dfz=d57 >/dev/null; sleep 8
for P in 0 100; do PIECE=$P docker compose up -d ticket >/dev/null 2>&1; sleep 6; curl -s -X POST localhost:20570/orders/1 >/dev/null
 for i in 1 2 3; do echo "== PIECE=$P run $i"; docker compose exec -T ticket python fill.py ${N:-30000}; docker compose exec -T store redis-cli config resetstat >/dev/null
  curl -s -X POST localhost:20570/clean-up; sleep 1; curl -s -X POST localhost:20570/orders/4902; while ! docker compose logs --since 40s ticket | grep -q 'clean-up done'; do sleep 1; done
  docker compose logs --no-log-prefix --since 40s ticket price seat payment | grep level | tail -6; docker compose exec -T store redis-cli info commandstats | egrep 'cmdstat_set:'; sleep 41; done; done
