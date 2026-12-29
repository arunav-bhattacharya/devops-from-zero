#!/bin/bash
# The checker's run: the main numbers one more time (Docker had no free disk while some of the first runs went on), and the night three times.
V=e; . "$(dirname "$0")/lib.sh"; exec > "$T.log" 2>&1; up; trap 'gone; cp "$T.log" "$R/again.log"; rm -f "$T.log"' EXIT
kubectl apply -f bookshop.yaml >/dev/null; settle bookshop 8; cloud; sleep 5
for i in 1 2 3; do echo "## no reserve, run $i"; say python3 crowd.py 12; kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; count 2 200; done
echo "## the reserve comes"; kubectl apply -f priority.yaml -f reserve.yaml >/dev/null; sleep 5; settle reserve 4; machines
for i in 1 2 3; do echo "## with a reserve, run $i"; say python3 crowd.py 12; settle reserve 4; kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; count 3 200; settle reserve 4; done
echo "## the night"; kubectl scale deployment/reserve --replicas=0 >/dev/null; kubectl apply -f budget-eight.yaml >/dev/null; sleep 5; count 2 200
for i in 1 2 3; do kubectl scale deployment/bookshop --replicas=4 >/dev/null; settle bookshop 4; echo "night $i:"; where; [ $i = 3 ] || { kubectl scale deployment/bookshop --replicas=8 >/dev/null; settle bookshop 8; }; done
echo "## the rule for eight"; sleep 80; say kubectl get pdb; machines; say kubectl apply -f budget-one-away.yaml; t=$(now); count 1 200; since $t; settle bookshop 4; machines; where; cloudlog; echo end; date -u; uptime
