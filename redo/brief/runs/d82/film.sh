#!/bin/bash
# The story, in its order, in one cluster.
. "$(dirname "$0")/lib.sh"; exec > "$R/film.log" 2>&1; up
docker stats --no-stream --format '{{.Name}} {{.MemUsage}}' | grep $C | clean
echo "## two machines"; say kubectl get nodes; say kubectl apply -f bookshop.yaml; settle bookshop 8; say kubectl get pods -o wide; where
echo "## full on paper"; say kubectl describe node $W; sleep 60; for i in 1 2 3; do say docker stats --no-stream $W ${W}2; sleep 5; done
echo "## twelve, no autoscaler"; say kubectl scale deployment/bookshop --replicas=12; sleep 8; say kubectl get pods --field-selector status.phase=Pending; p=$(kubectl get pods --field-selector status.phase=Pending -o name | head -1); say kubectl describe $p; say kubectl get events --field-selector reason=FailedScheduling; say kubectl get deployment bookshop; say kubectl scale deployment/bookshop --replicas=8; settle bookshop 8
echo "## a machine comes"; kubectl get nodes -w > w.txt 2>&1 & w=$!; cloud; sleep 12; say python3 crowd.py 12; kill $w; clean < w.txt; machines; where; cloudlog
echo "## the crowd goes"; kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; where; t=$(now); count 2 200; since $t; settle bookshop 8; machines; where; cloudlog
echo "## the reserve"; say kubectl apply -f priority.yaml; say kubectl get priorityclass; say kubectl apply -f reserve.yaml; sleep 4; say kubectl get pods -l app=reserve; settle reserve 4; machines; where; cloudlog
echo "## the crowd again"; say python3 crowd.py 12; where; say kubectl get pods -l app=reserve; say kubectl get events --field-selector reason=Preempted; settle reserve 4; machines; where; cloudlog
echo "## the evening ends"; kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; where; t=$(now); count 3 200; since $t; settle bookshop 8; settle reserve 4; machines; where; cloudlog
echo "## no reserve at night"; say kubectl scale deployment/reserve --replicas=0; t=$(now); count 2 200; since $t; machines; where; cloudlog
echo "## the night, with a rule for eight"; say kubectl apply -f budget-eight.yaml; say kubectl scale deployment/bookshop --replicas=4; settle bookshop 4; where; sleep 100; say kubectl get pdb; machines; where; cloudlog
echo "## one may be away"; say kubectl apply -f budget-one-away.yaml; sleep 2; say kubectl get pdb; t=$(now); count 1 200; since $t; settle bookshop 4; machines; where; cloudlog
echo end; date -u; uptime
