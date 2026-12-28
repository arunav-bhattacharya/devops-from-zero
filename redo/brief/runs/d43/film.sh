#!/bin/bash
# The commands of the film in the order of the story, with the names of the story. In the lab, each state of bookshop.yaml is a file of its own; here it is copied to bookshop.yaml.
. "$(dirname "$0")/lib.sh"; up; date; begin
crowd() { kubectl exec crowd -- python crowd.py $1 $2 & Q=$!; }
use() { cp $1 bookshop.yaml; say kubectl apply -f bookshop.yaml; ready; }
echo "## ten in the evening"; fresh bookshop-limit.yaml; say kubectl get pods $P; sleep 3; crowd 150 60; sleep 50; say kubectl get pods $P; wait $Q; N=$(names | head -1); say kubectl describe pod $N; say kubectl logs $N --previous
echo "## the checks"; fresh bookshop-health.yaml; say kubectl get pods $P; A=$(names | head -1); B=$(names | tail -1); kubectl exec $A -- python close.py 25 & sleep 14; say kubectl get pods $P; wait %1 2>/dev/null; sleep 8; say kubectl get pods $P; say kubectl exec $B -- python stuck.py; sleep 45; say kubectl get pods $P
for i in 1 2 3; do echo "## the check that kills, run $i"; fresh bookshop-tight.yaml; sleep 3; crowd 150 90; wait $Q; say kubectl get pods $P; stops; say kubectl get events --field-selector reason=Killing; done; N=$(kubectl get pods $P --sort-by='.status.containerStatuses[0].restartCount' -o jsonpath='{.items[-1:].metadata.name}'); say kubectl describe pod $N
echo "## Sam measures"; fresh bookshop-health.yaml; sleep 5; crowd 45 75; sleep 70; say kubectl top pods $P; wait $Q; mem; crowd 150 75; sleep 70; say kubectl top pods $P; wait $Q; mem; N=$(names | head -1); say kubectl exec $N -- cat /sys/fs/cgroup/memory.peak; say kubectl exec $N -- cat /sys/fs/cgroup/memory.events
echo "## the new numbers"; fresh bookshop-limit.yaml; use bookshop-health.yaml; sleep 5; crowd 150 60; wait $Q; say kubectl get pods $P; mem
for i in 1 2 3; do echo "## one copy is lost, two carry the crowd, run $i"; fresh bookshop-health.yaml; sleep 3; crowd 150 60; sleep 20; kubectl scale deployment/bookshop --replicas=2; wait $Q; say kubectl get pods $P; mem; done
echo "## the autoscaler"; fresh bookshop-health.yaml; sleep 5; say kubectl apply -f bookshop-hpa.yaml; until kubectl get hpa bookshop | grep -qE 'cpu: [0-9]+%'; do sleep 2; done; kubectl get hpa -w > hpa.txt & w=$!; crowd 150 150; t=$(now); until [ "$(kubectl get deployment bookshop -o jsonpath='{.status.readyReplicas}')" -ge 6 ]; do sleep .5; done; echo "six copies are ready after $(since $t)"; wait $Q; say kubectl top pods $P; kill $w; echo '$ kubectl get hpa -w'; cat hpa.txt; mem
echo "## more copies before the sale"; say kubectl patch hpa bookshop -p '{"spec":{"minReplicas":6}}'; say kubectl get hpa; say kubectl apply -f bookshop-pdb.yaml; say kubectl get pdb
echo end; date
