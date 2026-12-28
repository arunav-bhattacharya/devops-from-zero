# film2.sh: the disk gets full, the error 429, the lines that wait, the oldest index goes away, the lines come
source redo/brief/runs/d56/env.sh; S=localhost:20560 P=localhost:20561; D=$(date -u +%Y.%m.%d);
alloc="curl -s '$S/_cat/allocation?v&h=node,disk.percent,disk.used,disk.total'"
last="curl -s '$S/k8s-logs-*/_search?size=1&sort=@timestamp:desc' | jq -r '.hits.hits[0]._source.\"@timestamp\"'"
bits() { for p in $(kubectl -n logging get pods -l app.kubernetes.io/name=fluent-bit -o name); do echo "$p"; kubectl -n logging logs $p --since=${1:-60s} | grep -vE 'inotify|^$' | cut -c1-420 | tail -${2:-6}; done; }
{ date -u; say "curl -s '$S/_cat/indices/k8s-logs-*?h=index,health,docs.count,store.size&s=index'"
time say python3 fill.py
say $alloc; sleep 15; say $alloc
say "curl -s '$S/_cat/indices/k8s-logs-*?h=index,health,docs.count,store.size&s=index'"
say "curl -s '$S/k8s-logs-$D/_settings' | jq '.[].settings.index.blocks'"
say "curl -s -H 'Content-Type: application/json' $S/k8s-logs-$D/_doc -d '{\"event\": \"test\"}' | jq"
echo "## status code"; curl -s -o /dev/null -w '%{http_code}\n' -H 'Content-Type: application/json' $S/k8s-logs-$D/_doc -d '{"event": "test"}'
echo "## orders while the store is closed"; date -u
for n in 4840 4841 4842; do say curl -s -d seat=1${n#484}C $P/orders/$n; done; date -u; sleep 45
say "curl -s $S/_cluster/health | jq -c '{status}'"
say $last; say "curl -s '$S/k8s-logs-*/_count?q=order:4840' | jq .count"
bits 60s 2
echo "## delete the oldest"; O=$(curl -s "$S/_cat/indices/k8s-logs-*?h=index&s=index" | head -1); date -u
say "curl -s -X DELETE $S/$O"; for i in $(seq 40); do B=$(curl -s "$S/k8s-logs-$D/_settings" | jq -c '.[].settings.index.blocks'); echo "$(date -u +%T) disk $(curl -s "$S/_cat/allocation?h=disk.percent" | head -1) block $B orders $(curl -s "$S/k8s-logs-*/_count?q=order:4840%20OR%20order:4841%20OR%20order:4842" | jq .count)"; [ "$B" = null ] && k=$((k+1)); [ "${k:-0}" -gt 20 ] && break; sleep 2; done
say $alloc; say $last; bits 60s 2
say "kubectl -n logging logs deploy/elasticsearch | grep -E 'watermark|read-only' | jq -r '.\"@timestamp\", .message' | tail -14"
docker stats --no-stream | grep d56; } 2>&1 | tidy | tee $R/film2.log
