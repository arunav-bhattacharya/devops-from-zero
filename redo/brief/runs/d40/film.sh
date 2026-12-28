#!/bin/bash
# The commands of the film in the order of the story. A small client in the cluster pays ten times each second through a Service, and writes each answer with its time.
. "$(dirname "$0")/lib.sh"; O=$HERE; up 1.1 1.2 1.3
mark() { echo "## $* ($(date +%T))"; echo "$(python3 -c 'import time;print(time.time())') $*" >> $W/marks; }
kubectl apply -f basket.yaml >/dev/null; cp bookshop-1.1.yaml bookshop.yaml
mark start; say kubectl apply -f bookshop.yaml; say kubectl rollout status deployment/bookshop; say kubectl get deployment bookshop; say kubectl get replicasets -l app=bookshop; say kubectl get pods -l app=bookshop
kubectl expose deployment bookshop --port 80 --target-port 8000 >/dev/null
cp $O/client.py . ; kubectl create configmap client --from-file=client.py >/dev/null
kubectl run client --image=bookshop:1.1 --overrides='{"spec":{"containers":[{"name":"client","image":"bookshop:1.1","command":["python","-u","/c/client.py"],"volumeMounts":[{"name":"c","mountPath":"/c"}]}],"volumes":[{"name":"c","configMap":{"name":"client"}}]}}' >/dev/null
kubectl wait --for=condition=Ready pod/client --timeout=60s >/dev/null; sleep 12
stamp() { python3 -uc 'import sys,time
t=time.time()
for l in sys.stdin: print(f"{time.time()-t:6.1f} s  {l}",end="",flush=True)'; }
watch() { ( kubectl get pods -l app=bookshop -w 2>&1 | stamp > $O/$1 ) & ( kubectl get rs -l app=bookshop -w 2>&1 | stamp > $O/rs-$1 ) & disown -a; sleep 1; }
look() { say kubectl exec deployment/bookshop -- python pay.py; }
mark "scale to 4 and back, no new version"; say kubectl scale deployment/bookshop --replicas=4; say kubectl get replicasets -l app=bookshop; say kubectl rollout history deployment/bookshop; kubectl scale deployment/bookshop --replicas=3; sleep 8
mark "1.2 with the wrong name, no check"; cp bookshop-wrong.yaml bookshop.yaml; watch watch-wrong.txt; say kubectl diff -f bookshop.yaml; say kubectl apply -f bookshop.yaml; say kubectl rollout status deployment/bookshop; mark "status is complete"; sleep 6; say kubectl get pods -l app=bookshop; say kubectl get replicasets -l app=bookshop; look; say kubectl logs deployment/bookshop --tail=4; 
sleep 8; mark undo; watch watch-undo.txt; say kubectl rollout undo deployment/bookshop; say kubectl rollout status deployment/bookshop; mark "undo complete"; sleep 5; say kubectl get pods -l app=bookshop; look; say kubectl get deployment bookshop -o jsonpath='{.spec.template.spec.containers[0]}'; say kubectl rollout history deployment/bookshop; sleep 5
mark "1.2 with the wrong name, with the check"; cp bookshop-check.yaml bookshop.yaml; watch watch-check.txt; say kubectl apply -f bookshop.yaml; T0=$(date +%s); say kubectl rollout status deployment/bookshop --timeout=60s; echo "$(( $(date +%s)-T0 )) s"; say kubectl get pods -l app=bookshop; say kubectl get replicasets -l app=bookshop; kubectl describe pods -l app=bookshop | grep -A12 ^Events | grep Unhealthy | clean; say kubectl rollout history deployment/bookshop; say kubectl get deployment bookshop
mark "corrected"; cp $LAB/bookshop.yaml bookshop.yaml; watch watch-good.txt; say kubectl apply -f bookshop.yaml; say kubectl rollout status deployment/bookshop --timeout=60s; mark "corrected complete"; sleep 5; say kubectl get pods -l app=bookshop; look; say kubectl rollout history deployment/bookshop; say kubectl rollout history deployment/bookshop --revision=4; sleep 4
mark "good 1.3 with the check"; sed -i '' 's/bookshop:1.2/bookshop:1.3/' bookshop.yaml; kubectl apply -f bookshop.yaml; kubectl rollout status deployment/bookshop --timeout=90s | tail -1; mark "1.3 complete"; sleep 6
mark "good 1.1 with no check"; cp $LAB/bookshop-1.1.yaml bookshop.yaml; kubectl apply -f bookshop.yaml; kubectl rollout status deployment/bookshop | tail -1; mark "1.1 complete"; sleep 10
mark "Recreate, 1.2 with the check"; cp $LAB/bookshop.yaml bookshop.yaml; python3 - <<'P'
s=open("bookshop.yaml").read(); s=s.replace("    rollingUpdate:\n      maxSurge: 1\n      maxUnavailable: 0\n","    type: Recreate\n"); open("bookshop.yaml","w").write(s)
P
say kubectl apply -f bookshop.yaml; kubectl rollout status deployment/bookshop --timeout=90s | tail -1; mark "Recreate complete"; sleep 6
mark end; kubectl logs client > $O/client.txt; cp $W/marks $O/marks.txt; python3 $O/count.py $O | tee $O/count.txt
echo end; pkill -f "$W/kube" ; true
