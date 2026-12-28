# norule.sh: the same error with no multiline rule
source redo/brief/runs/d56/env.sh; S=localhost:20560 P=localhost:20561
python3 - <<'P'
s=open('fluent-bit-values.yaml').read(); a=s.index('          - name: multiline  '); b=s.index('          - name: kubernetes'); open('no-rule.yaml','w').write(s[:a]+s[b:])
P
go() { helm upgrade --install fluent-bit fluent/fluent-bit -n logging --version 0.59.1 -f $1 | grep STATUS; kubectl -n logging rollout restart ds/fluent-bit; kubectl -n logging rollout status ds/fluent-bit | tail -1; sleep 10; }
{ go no-rule.yaml; T0=$(date -u +%Y-%m-%dT%H:%M:%SZ); say "curl -s -d seat=98Z $P/orders/4832"; sleep 14
curl -s "$S/k8s-logs-*/_search?size=50&sort=@timestamp" -H 'Content-Type: application/json' -d "{\"query\":{\"range\":{\"@timestamp\":{\"gte\":\"$T0\"}}}}" | jq -c '.hits.hits[]._source | select(.kubernetes.container_name == "shop") | [."@timestamp", .log, .event]'
go fluent-bit-values.yaml; } 2>&1 | tidy | tee $R/norule.log
