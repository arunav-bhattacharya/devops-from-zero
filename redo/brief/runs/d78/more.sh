#!/bin/bash
# Repeated runs, and the questions of the page.
V=b PORT=20785; . "$(dirname "$0")/lib.sh"; exec > "$R/more.log" 2>&1; up; kubectl apply -f orders.yaml; quiet
for i in 1 2 3; do echo "## no rule, run $i"; both $W; guests 45 > g.txt & sleep 8; t=$(now); kubectl drain $W --ignore-daemonsets 2>&1 | clean; since $t; quiet; wait; cat g.txt; short; open $W; done
kubectl apply -f rule-one.yaml
for i in 1 2 3; do echo "## one must run, run $i"; both $W; guests 60 > g.txt & sleep 8; t=$(now); kubectl drain $W --ignore-daemonsets 2>&1 | clean; since $t; wait; cat g.txt; quiet; short; open $W; done
echo "## the app leaves at once"; kubectl set env deployment/orders LEAVE=0; quiet
for i in 1 2 3; do echo "run $i"; both $W; guests 60 > g.txt & sleep 8; kubectl drain $W --ignore-daemonsets 2>&1 | clean | grep -c retry; wait; cat g.txt; quiet; open $W; done
kubectl set env deployment/orders LEAVE-; quiet
echo "## spread, five restarts from one machine"
sed '/matchLabelKeys/d' orders-spread.yaml > s2.yaml; kubectl get deployment orders -o yaml >/dev/null
for f in orders-spread.yaml; do kubectl delete deployment orders >/dev/null; kubectl apply -f $f >/dev/null; quiet; echo "file $f"; for i in 1 2 3 4 5; do both ${W}2 >/dev/null; kubectl rollout restart deployment/orders >/dev/null; quiet; short | awk '{print $NF}' | sort | tr '\n' ' '; echo; done; done
echo end; date -u
