#!/bin/bash
# cluster A: what heals, and what stops when one part of the control plane stops
export KUBECONFIG=/private/tmp/claude-501/s/313854131829/scratchpad/run/kubeconfig
ts(){ python3 -c 'import time;print("%.2f"%time.time())'; }
d(){ python3 -c "print(round($2-$1,1))"; }
ready(){ kubectl get pods -l app=web --no-headers 2>/dev/null | grep -c '1/1.*Running'; }
wait3(){ until [ "$(ready)" = 3 ]; do sleep .2; done; }
CP=devops-control-plane; M=/etc/kubernetes/manifests
for i in 1 2 3; do
  P=$(kubectl get pods -l app=web -o name | head -1); A=$(ts); kubectl delete $P --wait=false >/dev/null
  until [ "$(kubectl get pods -l app=web --no-headers | grep -v Terminating | grep -c '1/1')" = 3 ]; do sleep .1; done; echo "run $i: Pod deleted -> 3 ready again: $(d $A $(ts)) s"
  sleep 2
done
echo "### watch of one delete"; (timeout 6 kubectl get pods -l app=web -w & ) ; sleep 1; kubectl delete $(kubectl get pods -l app=web -o name | head -1) --wait=false; sleep 6
echo "### one container dies"; L=$(kubectl get pods -l app=web --no-headers -o custom-columns=N:.metadata.name,H:.spec.nodeName | head -1); set -- $L
C=$(docker exec $2 crictl ps --label io.kubernetes.pod.name=$1 -q | head -1); A=$(ts); docker exec $2 crictl stop $C >/dev/null
until kubectl get pod $1 --no-headers | awk '{print $4}' | grep -q '^1'; do sleep .1; done; until kubectl get pod $1 --no-headers | grep -q 1/1; do sleep .1; done; echo "container stopped -> restarted in the same Pod: $(d $A $(ts)) s"; kubectl get pods -o wide
echo "### scheduler stopped"; docker exec $CP mv $M/kube-scheduler.yaml /root/; sleep 4; kubectl scale deployment web --replicas=4; sleep 10; kubectl get pods -o wide; docker exec $CP mv /root/kube-scheduler.yaml $M/; A=$(ts)
until [ "$(kubectl get pods -l app=web --no-headers | grep -c '1/1')" = 4 ]; do sleep .3; done; echo "scheduler back -> 4 ready: $(d $A $(ts)) s"
echo "### controller manager stopped"; docker exec $CP mv $M/kube-controller-manager.yaml /root/; sleep 4; kubectl delete $(kubectl get pods -l app=web -o name | head -2) --wait=false; sleep 12; kubectl get pods; kubectl get deployment web; docker exec $CP mv /root/kube-controller-manager.yaml $M/; A=$(ts)
until [ "$(kubectl get pods -l app=web --no-headers | grep -v Terminating | grep -c '1/1')" = 4 ]; do sleep .3; done; echo "controller manager back -> 4 ready: $(d $A $(ts)) s"
echo "### api server stopped"; IP=$(kubectl get pods -l app=web -o jsonpath='{.items[0].status.podIP}'); docker exec $CP mv $M/kube-apiserver.yaml /root/; sleep 6
kubectl get pods 2>&1 | tail -1; for i in 1 2 3 4 5; do docker exec devops-worker curl -s -o /dev/null -w '%{http_code} ' http://$IP; done; echo "<- answers from the app at $IP"
docker exec $CP mv /root/kube-apiserver.yaml $M/; A=$(ts); until kubectl get pods >/dev/null 2>&1; do sleep .3; done; echo "api server back after $(d $A $(ts)) s"; kubectl get pods
