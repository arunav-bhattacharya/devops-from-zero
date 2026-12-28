#!/bin/bash
# The checks: a closed copy, a stuck copy, a check that is too strict under load, a slow start; and the CPU limit.
. "$(dirname "$0")/lib.sh"; up; date; begin
ev() { kubectl get events --field-selector involvedObject.name=$1 -o custom-columns=REASON:.reason,COUNT:.count,MESSAGE:.message; }
two() { for i in 1 2 3 4 5 6 7 8 9 10; do kubectl exec crowd -- python -c "
import urllib.request, collections
c = collections.Counter(urllib.request.urlopen('http://bookshop/').headers['X-Copy'] for _ in range(20)); print(dict(c))"; [ $i = ${1:-1} ] && break; done; }
echo "## readiness: a closed copy"; fresh bookshop-health.yaml; two; N=$(names | head -1); say kubectl exec $N -- python close.py 25 & sleep 14; say kubectl get pods $P; two; wait %1; sleep 5; say kubectl get pods $P; two; ev $N
for i in 1 2 3; do echo "## liveness: a stuck copy, run $i"; N=$(names | sed -n ${i}p); say kubectl exec $N -- python stuck.py; t=$(now); until [ "$(kubectl get pod $N -o jsonpath='{.status.containerStatuses[0].ready}')" = false ]; do sleep .3; done; echo "not ready after $(since $t)"; [ $i = 1 ] && say kubectl get pods $P; until [ "$(kubectl get pod $N -o jsonpath='{.status.containerStatuses[0].restartCount}')" = 1 ]; do sleep .3; done; echo "started again after $(since $t)"; until [ "$(kubectl get pod $N -o jsonpath='{.status.containerStatuses[0].ready}')" = true ]; do sleep .3; done; echo "ready after $(since $t)"; say kubectl get pods $P; ev $N; kubectl get pod $N -o jsonpath='{.status.containerStatuses[0].lastState}'; echo; done
echo "## the slow start"; say kubectl apply -f bookshop-slow-wrong.yaml; sleep 75; say kubectl get pods -l app=bookshop-slow; ev $(kubectl get pods -l app=bookshop-slow -o jsonpath='{.items[0].metadata.name}'); say kubectl logs -l app=bookshop-slow --previous
say kubectl apply -f bookshop-slow.yaml; t=$(now); kubectl rollout status deployment/bookshop-slow; echo "ready after $(since $t)"; say kubectl get pods -l app=bookshop-slow; sleep 15; say kubectl get pods -l app=bookshop-slow; kubectl delete deployment bookshop-slow
crowd() { kubectl exec crowd -- python crowd.py $1 $2 & Q=$!; }
for i in 1 2 3; do echo "## the check that is too strict, run $i"; fresh bookshop-tight.yaml; sleep 3; watch_pods > w.txt & w=$!; crowd 150 90; wait $Q; kill $w; awk 'NR%4==1' w.txt; say kubectl get pods $P; ev $(names | head -1); stops; done
kubectl describe pods $P | grep -A6 'Last State'
echo "## the same CPU limit with no liveness check"; sed '/livenessProbe/,/periodSeconds: 5/d' bookshop-tight.yaml > cpu.yaml; grep -c livenessProbe cpu.yaml; fresh cpu.yaml; sleep 3; crowd 150 60; sleep 50; kubectl top pods; mem; wait $Q; say kubectl get pods $P; kubectl exec $(names | head -1) -- cat /sys/fs/cgroup/cpu.stat
echo end; date
