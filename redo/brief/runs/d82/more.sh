#!/bin/bash
# Three runs of each crowd, and the single facts of the page.
V=b; . "$(dirname "$0")/lib.sh"; exec > "$R/more.log" 2>&1; up
kubectl apply -f bookshop.yaml >/dev/null; settle bookshop 8; cloud; sleep 5
for i in 1 2 3; do echo "## no reserve, run $i"; say python3 crowd.py 12; kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; count 2 200; done
echo "## the reserve comes"; kubectl apply -f priority.yaml -f reserve.yaml >/dev/null; sleep 5; settle reserve 4; machines
for i in 1 2 3; do echo "## with a reserve, run $i"; say python3 crowd.py 12; settle reserve 4; kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; count 3 200; settle reserve 4; settle bookshop 8; done; cloudlog
echo "## no request on full machines"; say kubectl create deployment norequest --image=registry.k8s.io/pause:3.10; sleep 6; say kubectl get pods -l app=norequest -o wide; machines; kubectl delete deployment norequest >/dev/null
echo "## too large"; kubectl create deployment large --image=registry.k8s.io/pause:3.10 >/dev/null; say kubectl set resources deployment/large --requests=cpu=1200m; sleep 15; say kubectl get pods -l app=large; kubectl delete deployment large >/dev/null; cloudlog
echo "## memory"; kubectl create deployment memory --image=registry.k8s.io/pause:3.10 >/dev/null; kubectl set resources deployment/memory --requests=memory=64Gi >/dev/null; sleep 6; kubectl get events --field-selector reason=FailedScheduling | grep memory | clean; kubectl delete deployment memory >/dev/null
echo "## at most three machines"; off; export MOST=3; cloud; say kubectl scale deployment/bookshop --replicas=16; sleep 25; say kubectl get pods; cloudlog; say kubectl scale deployment/bookshop --replicas=8; off
echo "## the fixed hour"; say kubectl autoscale deployment bookshop --min=8 --max=16 --cpu=50%; say kubectl patch hpa bookshop -p '{"spec":{"minReplicas":12}}'; for _ in $(seq 60); do [ "$(kubectl get deployment bookshop -o jsonpath='{.spec.replicas}')" = 12 ] && break; sleep 2; done; say kubectl get hpa; say kubectl get deployment bookshop
echo end; date -u; uptime
