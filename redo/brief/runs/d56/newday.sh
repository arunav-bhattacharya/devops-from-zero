# newday.sh: the disk is full, and the next day begins. What occurs with the first line of this day?
source redo/brief/runs/d56/env.sh; S=localhost:20560; N=k8s-logs-$(date -u -v+1d +%Y.%m.%d)
{ python3 fill.py | tail -1; sleep 12; curl -s "$S/_cat/allocation?v&h=node,disk.percent"
say "curl -s -H 'Content-Type: application/json' '$S/$N/_doc?timeout=20s' -d '{\"event\": \"test\"}' | jq '.status, .error.reason'"
say "curl -s $S/_cluster/health | jq -c '{status}'"; say "curl -s '$S/_cat/indices/k8s-logs-*?h=index,health&s=index'"
say "curl -s '$S/_cluster/allocation/explain' -H 'Content-Type: application/json' -d '{\"index\": \"$N\", \"shard\": 0, \"primary\": true}' | jq -r '.node_allocation_decisions[].deciders[].explanation'"
echo "## a search in the old days"; say "curl -s '$S/k8s-logs-*/_search?size=0' | jq -c '{timed_out, _shards, hits}'"
O=$(curl -s "$S/_cat/indices/k8s-logs-*?h=index&s=index" | head -2); for o in $O; do curl -s -X DELETE $S/$o; done; sleep 25; echo; curl -s "$S/_cat/allocation?v&h=node,disk.percent"; say "curl -s '$S/_cat/indices/k8s-logs-*?h=index,health&s=index'"; } 2>&1 | tidy | tee $R/newday.log
