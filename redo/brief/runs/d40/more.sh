#!/bin/bash
# Three runs of each kind of rollout with a client that pays ten times each second, and then the facts of the page.
. "$(dirname "$0")/lib.sh"; O=$HERE; up 1.1 1.2 1.3
mark() { echo "## $* ($(date +%T))"; echo "$(python3 -c 'import time;print(time.time())') $*" >> $W/marks; }
kubectl apply -f basket.yaml >/dev/null; kubectl apply -f bookshop-1.1.yaml >/dev/null; kubectl rollout status deployment/bookshop >/dev/null; kubectl expose deployment bookshop --port 80 --target-port 8000 >/dev/null
cp $O/client.py .; kubectl create configmap client --from-file=client.py >/dev/null
kubectl run client --image=bookshop:1.1 --overrides='{"spec":{"containers":[{"name":"client","image":"bookshop:1.1","command":["python","-u","/c/client.py"],"volumeMounts":[{"name":"c","mountPath":"/c"}]}],"volumes":[{"name":"c","configMap":{"name":"client"}}]}}' >/dev/null
kubectl wait --for=condition=Ready pod/client --timeout=60s >/dev/null; sleep 10
roll() { mark "$1"; kubectl apply -f $2 >/dev/null; T=$(python3 -c 'import time;print(time.time())'); kubectl rollout status deployment/bookshop --timeout=90s | tail -1; python3 -c "import time;print(f'{time.time()-$T:.1f} s')"; sleep 10; }
sed 's/bookshop:1.1/bookshop:1.3/' bookshop-1.1.yaml > good-nocheck.yaml; sed 's/bookshop:1.2/bookshop:1.3/' bookshop.yaml > good-check.yaml
python3 - <<'P'
s=open("bookshop.yaml").read(); open("recreate.yaml","w").write(s.replace("    rollingUpdate:\n      maxSurge: 1\n      maxUnavailable: 0\n","    type: Recreate\n"))
P
for n in 1 2 3; do
  roll "wrong name, no check, run $n" bookshop-wrong.yaml
  mark "undo, run $n"; T=$(python3 -c 'import time;print(time.time())'); kubectl rollout undo deployment/bookshop >/dev/null; kubectl rollout status deployment/bookshop | tail -1; python3 -c "import time;print(f'{time.time()-$T:.1f} s')"; sleep 10
  roll "good version, no check, run $n" good-nocheck.yaml
  roll "good version, with the check, run $n" bookshop.yaml
  roll "good version again, with the check, run $n" good-check.yaml
  roll "Recreate, run $n" recreate.yaml
  kubectl delete deployment bookshop >/dev/null; kubectl apply -f bookshop-1.1.yaml >/dev/null; sleep 12
done
mark end; kubectl logs client > $W/client.txt; mkdir -p $O/three; cp $W/client.txt $W/marks $O/three/; mv $O/three/marks $O/three/marks.txt; python3 $O/count.py $O/three | tee $O/count3.txt; kubectl delete pod client --force >/dev/null 2>&1
echo "## facts"
say kubectl apply -f bookshop.yaml; kubectl rollout status deployment/bookshop | tail -1; say kubectl apply -f bookshop.yaml
sed 's/app: bookshop/app: shop/' bookshop.yaml > sel.yaml; say kubectl apply -f sel.yaml
python3 - <<'P'
s=open("bookshop.yaml").read(); i=s.index("template:"); open("lab.yaml","w").write(s[:i]+s[i:].replace("app: bookshop","app: shop"))
s=open("bookshop-check.yaml").read(); open("dead.yaml","w").write(s.replace("  replicas: 3\n","  replicas: 3\n  progressDeadlineSeconds: 20\n"))
P
kubectl delete deployment bookshop >/dev/null; say kubectl apply -f lab.yaml; kubectl apply -f bookshop.yaml >/dev/null; kubectl rollout status deployment/bookshop | tail -1
echo "## the deadline"; kubectl apply -f dead.yaml >/dev/null; say kubectl rollout status deployment/bookshop; say kubectl logs -l app=bookshop --tail=1 --prefix; kubectl get deployment bookshop -o jsonpath='{range .status.conditions[*]}{.type} {.status} {.reason} {.message}{"\n"}{end}'; say kubectl diff -f bookshop.yaml >/dev/null; say kubectl rollout undo deployment/bookshop; say kubectl rollout undo deployment/bookshop --to-revision=1; say kubectl rollout history deployment/bookshop
kubectl apply -f bookshop.yaml >/dev/null; kubectl rollout status deployment/bookshop | tail -1
echo "## no basket: all copies ask for the same thing"; kubectl scale deployment/basket --replicas=0 >/dev/null; sleep 15; say kubectl get pods -l app=bookshop; say kubectl get deployment bookshop; kubectl scale deployment/basket --replicas=1 >/dev/null; sleep 12; say kubectl get deployment bookshop
echo "## a copy is deleted"; say kubectl get pods -l app=bookshop -o name; P=$(kubectl get pods -l app=bookshop -o name | head -1); kubectl delete $P --wait=false >/dev/null; sleep 1; say kubectl get pods -l app=bookshop
say kubectl get deployment bookshop -o jsonpath='{.spec.strategy} {.spec.progressDeadlineSeconds} {.spec.revisionHistoryLimit}'; echo
echo "## the wrong file in the test cluster"; sed 's/name: basket$/name: basket-test/; s/app: basket /app: basket-test /' basket.yaml > bt.yaml; kubectl create namespace test >/dev/null; kubectl apply -n test -f bt.yaml >/dev/null; kubectl apply -n test -f bookshop-wrong.yaml >/dev/null; kubectl rollout status -n test deployment/bookshop | tail -1; sleep 8; say kubectl exec -n test deployment/bookshop -- python pay.py
echo end
