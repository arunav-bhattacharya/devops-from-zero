#!/bin/bash
# The proof of the chain: the same crowd with three healthy copies, then with one copy taken away, then the crowd of the sale. Three runs of each.
. "$(dirname "$0")/lib.sh"; up; date; begin
one() { local w; watch_pods > w.txt & w=$!; "$@"; kill $w; wait $w 2>/dev/null; }
crowd() { kubectl exec crowd -- python crowd.py $1 $2 & Q=$!; }
echo "## a normal evening: 45 customers"; fresh bookshop-limit.yaml; mem; crowd 45 40; sleep 32; mem; wait $Q; mem
for i in 1 2 3; do echo "## run $i: 120 customers, three copies, 60 s, nothing happens to them"; fresh bookshop-limit.yaml; sleep 3; crowd 120 60; wait $Q; mem; kubectl get pods $P
  echo "## run $i: the same 120 customers, but after 20 s one copy is taken away (scale to 2)"; sleep 5; crowd 120 50; sleep 20; date +%T; kubectl scale deployment/bookshop --replicas=2; sleep 14; stops; wait $Q; kubectl get pods $P
  echo "## run $i: 150 customers, three copies"; fresh bookshop-limit.yaml; sleep 3; date -u +%T; crowd 150 45; for k in 1 2 3 4 5 6 7 8 9 10 11 12 13 14; do sleep 1; s=$(stops); [ $(echo "$s" | grep -c OOM) -ge 3 ] && break; done; echo "$s"; wait $Q; stops; kubectl get pods $P; done
kubectl describe pods $P | grep -A5 'Last State'; echo end; date
