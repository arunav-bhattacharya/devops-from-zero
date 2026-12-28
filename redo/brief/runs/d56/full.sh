# full.sh: the disk of the store completely full, with no last mark. The last script, because the store does not come back
source redo/brief/runs/d56/env.sh; S=localhost:20560; J='Content-Type: application/json'
{ curl -s -X POST "$S/_ilm/stop"; curl -s -X PUT "$S/_cluster/settings" -H "$J" -d '{"persistent": {"cluster.routing.allocation.disk.threshold_enabled": false}}'; echo; python3 fill.py 101 2>&1 | tail -3; sleep 40
say "curl -s -m 20 '$S/_cat/allocation?h=node,disk.percent'"; say "curl -s -m 40 '$S/_cat/indices/k8s-logs-*?h=index'"; say "curl -s -m 40 $S/_cluster/health"; kubectl -n logging get pods; kubectl -n logging logs deploy/elasticsearch --tail 400 | grep -oE 'No space left on device' | sort | uniq -c; } 2>&1 | tidy | cut -c1-400 | tee $R/full.log
