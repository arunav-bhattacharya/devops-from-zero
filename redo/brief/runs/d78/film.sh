#!/bin/bash
# The story, in its order, in one cluster.
. "$(dirname "$0")/lib.sh"; exec > "$R/film.log" 2>&1; up
say kubectl get nodes; docker stats --no-stream --format '{{.Name}} {{.MemUsage}}' | grep $C | clean
say kubectl apply -f orders.yaml; quiet; where; curl -s http://127.0.0.1:$PORT/order
echo "## cordon"; say kubectl cordon ${W}2; say kubectl get nodes; where; say kubectl uncordon ${W}2
echo "## the last update"; say kubectl drain ${W}2; say kubectl get nodes; say kubectl drain ${W}2 --ignore-daemonsets; quiet; where; say kubectl get pods -A -o wide --field-selector spec.nodeName=${W}2; say kubectl uncordon ${W}2; sleep 5; where
echo "## noon"; guests 60 > g.txt & sleep 10; t=$(now); say kubectl drain $W --ignore-daemonsets; since $t; quiet; since $t; where; wait; cat g.txt; say kubectl uncordon $W
echo "## spread"; say kubectl apply -f orders-spread.yaml; quiet; where
echo "## the spread rule works only at the start"; kubectl drain $W --ignore-daemonsets >/dev/null 2>&1; quiet; open $W; sleep 3; where
echo "## one must run"; say kubectl apply -f rule-one.yaml; sleep 2; say kubectl get pdb; guests 60 > g.txt & sleep 10; t=$(now); say kubectl drain ${W}2 --ignore-daemonsets; since $t; wait; cat g.txt; quiet; where; say kubectl uncordon ${W}2
echo "## the trap"; say kubectl apply -f rule-two.yaml; sleep 2; say kubectl get pdb; t=$(now); say kubectl drain $W --ignore-daemonsets --timeout=60s; since $t; where; say kubectl get nodes
echo "## the way out"; say kubectl apply -f rule-one.yaml; say kubectl uncordon $W; say kubectl rollout restart deployment/orders; quiet; where
echo "## old files"; say kubectl version; say kubectl api-versions; say kubectl apply --dry-run=server -f old-project/; say kubectl apply -f old-project/receipts-rule.yaml; sed -i.x 's/v1beta1/v1/' old-project/receipts-rule.yaml; rm old-project/*.x; say kubectl apply --dry-run=server -f old-project/
echo "## the full job"; say kubectl get nodes; guests 90 > g.txt & sleep 8; say kubectl uncordon ${W}3; t=$(now); say kubectl drain $W --ignore-daemonsets --timeout=120s; since $t; quiet; where; say kubectl delete node $W; docker rm -f $W >/dev/null; say kubectl get nodes; wait; cat g.txt
echo "## a machine dies"; where; guests 420 > g.txt & sleep 10; t=$(now); docker stop -t 0 ${W}3 >/dev/null; for i in $(seq 40); do sleep 10; echo; since $t; kubectl get nodes --no-headers | clean | awk '{print $1,$2}' | tr '\n' ' '; short; done; wait; cat g.txt
echo end; date -u
