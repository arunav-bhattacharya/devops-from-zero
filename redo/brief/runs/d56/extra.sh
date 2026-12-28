# extra.sh: no toleration; a node that goes and comes; sizes
source redo/brief/runs/d56/env.sh; S=localhost:20560 P=localhost:20561; UP="helm upgrade --install fluent-bit fluent/fluent-bit -n logging --version 0.59.1"
pods() { kubectl -n logging get pods -l app.kubernetes.io/name=fluent-bit -o custom-columns=NAME:.metadata.name,STATUS:.status.phase,NODE:.spec.nodeName; }
roll() { kubectl -n logging rollout restart ds/fluent-bit >/dev/null; kubectl -n logging rollout status ds/fluent-bit >/dev/null; sleep ${1:-10}; }
{ $UP -f fluent-bit-values.yaml | grep STATUS; roll
echo "## with the rule"; say "curl -s -d seat=99Z $P/orders/4831"; sleep 14; say "curl -s '$S/k8s-logs-*/_count?q=log:KeyError' | jq .count"
python3 - <<'P'
t=open('fluent-bit-values.yaml').read(); a=t.index('tolerations:'); b=t.index('args:'); open('no-permit.yaml','w').write(t[:a]+t[b:])
P
echo "## without the toleration"; $UP -f no-permit.yaml | grep STATUS; kubectl -n logging rollout status ds/fluent-bit | tail -1; sleep 8; pods
echo "## a node goes, and it comes back"; $UP -f fluent-bit-values.yaml | grep STATUS; kubectl -n logging rollout status ds/fluent-bit | tail -1; pods
say kubectl delete node dfz-d56-train-tickets-worker2; sleep 20; pods; docker restart dfz-d56-train-tickets-worker2 >/dev/null; for i in $(seq 20); do kubectl get node dfz-d56-train-tickets-worker2 >/dev/null 2>&1 && break; sleep 2; done; echo "the node is there again"; sleep 25; pods; kubectl get nodes
echo "## sizes"; docker exec dfz-d56-train-tickets-worker crictl images | grep -E "elastic|fluent|tickets"; docker exec dfz-d56-train-tickets-worker2 crictl images | grep -E "elastic|fluent|tickets"; docker images kindest/node; docker ps -as --filter name=dfz-d56 --format '{{.Names}} {{.Size}}'; for n in control-plane worker worker2; do docker exec dfz-d56-train-tickets-$n du -sh /var/lib/containerd | sed "s/^/$n /"; done
} 2>&1 | tidy | tee $R/extra.log
