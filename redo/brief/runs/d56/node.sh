# node.sh: a node goes away, and later it comes back. The collector follows
source redo/brief/runs/d56/env.sh; W=dfz-d56-train-tickets-worker2
pods() { date -u +%T; kubectl -n logging get pods -l app.kubernetes.io/name=fluent-bit -o custom-columns=NAME:.metadata.name,NODE:.spec.nodeName --no-headers; }
{ pods; docker stop $W >/dev/null; say kubectl delete node $W; for i in $(seq 40); do [ $(kubectl -n logging get pods -l app.kubernetes.io/name=fluent-bit --no-headers | wc -l) = 2 ] && break; sleep 5; done; pods
docker start $W >/dev/null; kubectl wait --for=create node/$W --timeout 90s; for i in $(seq 40); do [ $(kubectl -n logging get pods -l app.kubernetes.io/name=fluent-bit --no-headers | wc -l) = 3 ] && break; sleep 1; done; sleep 10; pods; kubectl get nodes; } 2>&1 | tidy | tee $R/node.log
