#!/bin/bash
# What the page says beside the film: helpers, restart policy, a missing image, namespaces, what can change in a Pod.
. "$(dirname "$0")/lib.sh"; up >/dev/null; load >/dev/null; k=kubectl
stamp() { python3 -uc 'import sys,time
t=time.time()
for l in sys.stdin: print(f"{time.time()-t:7.1f} s  {l}",end="",flush=True)'; }
echo "## helpers, three times"; for n in 1 2 3; do ( kubectl get pods -w 2>&1 | stamp ) > w.txt & sleep .5; kubectl apply -f reader-helpers.yaml; sleep 1; kubectl get pods; sleep 14; kill $(jobs -p) 2>/dev/null; pkill -P $$ -f 'get pods -w'; cat w.txt; [ $n -lt 3 ] && { time kubectl delete pod reader-helpers; }; done 2>&1 | clean
say kubectl get pods
kubectl port-forward pod/reader-helpers 20390:8000 >/dev/null 2>&1 & PF=$!; sleep 2; say curl -s localhost:20390; kill $PF
say kubectl logs reader-helpers -c visits; say kubectl logs reader-helpers; say kubectl logs reader-helpers -c get-book
say kubectl exec reader-helpers -c visits -- python -c 'import urllib.request as u; print(u.urlopen("http://localhost:8000").read().decode())'; say kubectl logs reader-helpers -c visits
say kubectl describe pod reader-helpers; say kubectl exec reader-helpers -c reader -- ls /books /visits
echo "## init that fails"; sed -e 's/sleep 3;/exit 1;/' -e 's/name: reader-helpers/name: broken-helper/' reader-helpers.yaml > b.yaml; kubectl apply -f b.yaml; sleep 25; say kubectl get pods; kubectl delete pod broken-helper >/dev/null
echo "## restart policy"; say kubectl run once --image=reader:1.0 --restart=Never; say kubectl run job --image=reader:1.0 --restart=Never --command -- python -c 'print("done")'; say kubectl run retry --image=reader:1.0 --restart=OnFailure --command -- python -c 'print("done")'; sleep 12; say kubectl get pods; for p in once job retry; do say kubectl get pod $p -o jsonpath='{.status.phase}'; done; say kubectl delete pod once job retry
echo "## image"; say kubectl run wrong --image=reader:1.1; sleep 6; say kubectl get pods; sleep 20; say kubectl get pods; say kubectl get pod wrong -o jsonpath='{.status.phase}'; kubectl delete pod wrong >/dev/null; say kubectl run big --image=reader:1.0 --overrides='{"spec":{"containers":[{"name":"big","image":"reader:1.0","resources":{"requests":{"cpu":"100"}}}]}}'; sleep 3; say kubectl get pods; kubectl describe pod big | tail -4 | clean; kubectl delete pod big > /dev/null
echo "## checks of the file"; sed 's/value: library.*/value: 8000/' reader.yaml > n.yaml; say kubectl apply -f n.yaml; say kubectl apply --dry-run=server -f reader-wrong.yaml; say kubectl create -f reader.yaml; say kubectl create -f reader.yaml; say kubectl apply -f reader.yaml; sleep 8
say kubectl logs reader --previous; say kubectl exec reader -- printenv LIBRARY_HOST; say kubectl label pod reader stage=test; say kubectl get pods --show-labels; say kubectl get pods -l app=reader; say kubectl get pods -o wide
sed 's/reader:1.0/reader:1.1/' reader.yaml > i.yaml; say kubectl apply -f i.yaml; sleep 8; say kubectl get pods; time kubectl delete pod reader
echo "## wrong Pod, exec"; say kubectl apply -f reader-wrong.yaml; sleep 25; say kubectl exec reader -- printenv; say kubectl get pod reader -o jsonpath='{.spec.containers[0].env}'; say kubectl explain pod.spec.containers.env.name; say kubectl explain pod.spec.restartPolicy
kubectl get pod reader -o yaml | grep -n '^[a-z]' ; wc -l reader-wrong.yaml; kubectl get pod reader -o yaml | wc -l
echo "## namespaces"; say kubectl get namespaces; say kubectl create namespace test; say kubectl apply -n test -f reader.yaml; sleep 7; say kubectl get pods; say kubectl get pods -n test; say kubectl get pods -A; say kubectl delete namespace test; say kubectl config get-contexts; echo end
