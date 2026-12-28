# lost.sh: which lines come later, and which are lost. A Pod writes numbered lines while the store says no.
#  few = 300 lines of 200 bytes (they stay in the file); many = 60,000 lines (12 MB, more than the two files of 1 MB on the node). open = the same with the store open, to compare
source redo/brief/runs/d56/env.sh; S=localhost:20560; J='Content-Type: application/json'; D=$(date -u +%Y.%m.%d)
write() { kubectl run "$1" --image=dfz-d56-tickets:2.0 --restart=Never --command -- python3 -uc "
import time
for n in range($2):
    print('{\"event\": \"$1\", \"n\": %d, \"message\": \"%s\"}' % (n, 'x' * 150))
    if n % 100 == 99: time.sleep($3)
time.sleep(600)" >/dev/null; }
count() { curl -s "$S/k8s-logs-*/_count?q=event:%22$1%22" | jq .count; }
range() { curl -s "$S/k8s-logs-*/_search?size=0&q=event:%22$1%22" -H "$J" -d '{"aggs":{"a":{"min":{"field":"n"}},"b":{"max":{"field":"n"}}}}' | jq -c '[.aggregations.a.value, .aggregations.b.value]'; }
block() { curl -s -X PUT "$S/_cluster/settings" -H "$J" -d "{\"persistent\": {\"cluster.routing.allocation.disk.watermark.low\": $1, \"cluster.routing.allocation.disk.watermark.high\": $2, \"cluster.routing.allocation.disk.watermark.flood_stage\": $3}}" >/dev/null; }
{ date -u; curl -s "$S/_cat/allocation?v&h=node,disk.percent"
for round in open1 1 open2 2 open3 3; do
  [[ $round = open* ]] || block '"1%"' '"2%"' '"3%"'; sleep 25; echo "## round $round, block: $(curl -s "$S/k8s-logs-$D/_settings" | jq -c '.[].settings.index.blocks')"
  write few-$round 300 0.1; write many-$round 60000 0.05; sleep 75
  echo "after 75 seconds: few $(count few-$round) many $(count many-$round)"; for p in $(kubectl get pod many-$round -o jsonpath='{.spec.nodeName}'); do docker exec $p sh -c "ls -lL /var/log/pods/default_many-$round*/many-$round/"; done
  block null null null; date -u +%T; for i in $(seq 6); do sleep 20; echo "$(date -u +%T) few $(count few-$round) many $(count many-$round) $(range many-$round)"; done
  kubectl delete pod few-$round many-$round --now >/dev/null
done
kubectl -n logging get pods; kubectl -n logging top pods 2>/dev/null; docker stats --no-stream | grep d56; } 2>&1 | tidy | tee $R/lost.log
