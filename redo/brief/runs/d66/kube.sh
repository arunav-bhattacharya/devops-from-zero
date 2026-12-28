#!/usr/bin/env bash
# The read-only identity in a practice cluster.   turn.py kube 2 -- bash redo/brief/runs/d66/kube.sh
W=${W:?a folder of your own}; LAB=$(cd "$(dirname "$0")/../../../../labs/issue-helper" && pwd); C=dfz-d66-kind
mkdir -p $W/k; cp $LAB/agent-reader.yaml $LAB/agent-kubeconfig.sh $W/k; cd $W/k; export KUBECONFIG=$W/k/admin
trap 'kind delete cluster --name '$C' >/dev/null 2>&1; rm -rf '$W/k EXIT
kind create cluster --name $C --image kindest/node:v1.37.0 --wait 180s >/dev/null 2>&1 || { echo "no cluster"; exit 1; }
kind load docker-image nginx:1.28 --name $C >/dev/null 2>&1
r() { echo; echo "\$ $*"; bash -c "$*" 2>&1; local c=$?; [ $c = 0 ] || echo "[exit $c]"; }
kubectl version | tail -1
r kubectl create namespace bookshop
r kubectl create deployment search --image=nginx:1.28 -n bookshop
kubectl rollout status deploy/search -n bookshop --timeout=120s
r kubectl apply -f agent-reader.yaml
r bash agent-kubeconfig.sh
r export KUBECONFIG=agent.kubeconfig
A="KUBECONFIG=agent.kubeconfig"
r "$A kubectl get pods"
r "$A kubectl auth can-i --list"
r "$A kubectl get secrets"
for n in 1 2 3; do r "$A kubectl delete deployment search"; done
r "$A kubectl get pods -n kube-system"
r kubectl get deployment search -n bookshop
r kubectl delete serviceaccount agent-reader -n bookshop
s=$(python3 -c 'import time;print(time.time())')
for i in $(seq 1 120); do o=$(KUBECONFIG=agent.kubeconfig kubectl get pods 2>&1) || { echo "refused after $(python3 -c "import time;print(round(time.time()-$s,1))") s: $o"; break; }; sleep 0.5; done
