#!/bin/bash
# The commands of the film in the order of the story. Two copies of the wrong Pod in the namespaces try2 and try3 give a second and a third row of times.
. "$(dirname "$0")/lib.sh"; O=$ROOT/redo/brief/runs/d39; up; date +%T
kubectl create deployment x --image=x --dry-run=client -o yaml >/dev/null
echo "## before the image is in the node"; kubectl run early --image=reader:1.0 >/dev/null; sleep 12; say kubectl get pods; kubectl describe pod early | tail -6 | clean; kubectl delete pod early >/dev/null
load; say docker exec $C-control-plane crictl images
echo "## the file"; say kubectl run reader --image=reader:1.0 --labels=app=reader --dry-run=client -o yaml; say kubectl get pods
sed 's/image:/imgae:/' reader.yaml > typo.yaml; cp typo.yaml reader.good; mv reader.yaml good.yaml; mv typo.yaml reader.yaml; say kubectl apply -f reader.yaml; say kubectl get pods; cp reader-wrong.yaml reader.yaml
echo "## wrong setting"; for n in try2 try3; do kubectl create namespace $n >/dev/null; done; sleep 1
stamp() { python3 -uc 'import sys,time
t=time.time()
for l in sys.stdin: print(f"{time.time()-t:7.1f} s  {l}",end="",flush=True)'; }
( kubectl get pods -w 2>&1 | stamp > $O/watch1.txt ) & for n in try2 try3; do ( kubectl get pods -w -n $n 2>&1 | stamp > $O/watch${n#try}.txt ) & done; sleep .5
say kubectl apply -f reader.yaml; T0=$(date +%s); kubectl apply -n try2 -f reader.yaml >/dev/null; kubectl apply -n try3 -f reader.yaml >/dev/null
sleep 1; say kubectl get pods; sleep 2; say kubectl get pods; say kubectl get pods --show-labels; say kubectl get pods -l app=reader; sleep 5; say kubectl get pods
at() { while [ $(( $(date +%s)-T0 )) -lt $1 ]; do sleep .5; done; echo "--- $1 s after apply"; }
at 22; say kubectl get pods; at 60; say kubectl get pod reader -o jsonpath='{.status.phase} {.status.containerStatuses[0].state} {.status.containerStatuses[0].lastState}'; say kubectl logs reader; say kubectl describe pod reader
at 480; say kubectl get pods; say kubectl describe pod reader; say kubectl logs reader --previous; say kubectl get pod reader -o yaml; at 660; say kubectl get pods
echo "## the repair"; cp good.yaml reader.yaml; say kubectl apply -f reader.yaml; say kubectl replace --force -f reader.yaml; sleep 2; say kubectl get pods; sleep 5; say kubectl get pods; say kubectl logs reader
kubectl port-forward pod/reader 20390:8000 > pf.txt 2>&1 & PF=$!; sleep 2; say curl -s localhost:20390; echo "port-forward:"; clean < pf.txt; kill $PF; say kubectl logs reader
echo "## alone"; say kubectl delete pod reader; sleep 10; say kubectl get pods; say kubectl config current-context
kill $(jobs -p) 2>/dev/null; echo end
