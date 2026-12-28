# reset.sh: back to the state before "helm upgrade": no collector, no index, a shop with no sold seat
source redo/brief/runs/d56/env.sh; S=localhost:20560
helm uninstall fluent-bit -n logging; kubectl -n logging delete pod --all --wait; for n in control-plane worker worker2; do docker exec dfz-d56-train-tickets-$n sh -c 'rm -f /var/log/fluent-bit.db*'; done
kubectl delete pod --all --wait; kubectl -n logging rollout status deploy/elasticsearch; kubectl rollout status deploy/tickets; sleep 5
