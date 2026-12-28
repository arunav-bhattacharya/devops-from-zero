#!/bin/bash
# The reserve with the priority -1000: the stand-in follows the rule of the documentation and orders nothing. Then the same with -10.
V=l; . "$(dirname "$0")/lib.sh"; exec > "$R/low.log" 2>&1; up
kubectl apply -f bookshop.yaml >/dev/null; settle bookshop 8; cloud; sleep 5
echo "## minus one thousand"; sed 's/value: -10$/value: -1000/' priority.yaml > low.yaml; say kubectl apply -f low.yaml; say kubectl apply -f reserve.yaml; sleep 100; say kubectl get pods -l app=reserve; machines; cloudlog
echo "## minus ten"; kubectl delete -f reserve.yaml -f low.yaml >/dev/null; say kubectl apply -f priority.yaml; say kubectl apply -f reserve.yaml; count 3 100; settle reserve 4; machines; cloudlog
echo end; date -u; uptime
