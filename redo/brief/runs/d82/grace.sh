#!/bin/bash
# Does each copy get the place of a placeholder at once? Eight tries for each grace period, with no autoscaler and three machines on.
V=g; . "$(dirname "$0")/lib.sh"; exec > "$R/grace.log" 2>&1; up
docker start ${W}3 >/dev/null; for _ in $(seq 60); do kubectl get node ${W}3 2>/dev/null | grep -q ' Ready' && break; sleep 1; done
kubectl apply -f bookshop.yaml -f priority.yaml >/dev/null; settle bookshop 8
for g in 0 1 2 5; do echo "## grace period $g"; sed "s/GracePeriodSeconds: .*/GracePeriodSeconds: $g/" reserve.yaml > r.yaml; kubectl delete deployment reserve --ignore-not-found >/dev/null; kubectl apply -f r.yaml >/dev/null; settle reserve 4
  for i in 1 2 3 4 5 6 7 8; do t=$(now); kubectl scale deployment/bookshop --replicas=12 >/dev/null; ok=no; for _ in $(seq 60); do [ "$(kubectl get deployment bookshop -o jsonpath='{.status.readyReplicas}')" = 12 ] && { ok=yes; break; }; sleep .5; done; echo "try $i: twelve ready: $ok $(since $t)"; kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; settle reserve 4; done; done
echo end; date -u; uptime
