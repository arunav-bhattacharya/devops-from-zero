#!/bin/bash
# The debug container without -i: a helper with a name, and its log. It runs in the cluster of boxes.sh, in a namespace of its own, with the kubectl of the node.
cd "$(dirname "$0")"; k() { docker exec -i dfz-d46-bookshop-control-plane kubectl --kubeconfig /etc/kubernetes/admin.conf -n tools "$@"; }
docker exec dfz-d46-bookshop-control-plane kubectl --kubeconfig /etc/kubernetes/admin.conf create namespace tools >/dev/null
{ k apply -f - < ../../../../labs/bookshop-broken/covers.yaml; k wait --for=condition=Ready pod/covers --timeout=60s
for i in 1 2 3; do echo "\$ kubectl debug covers -c helper$i --image=busybox:1.37 --target=covers -- wget -qO- http://localhost:8000"; k debug covers -c helper$i --image=busybox:1.37 --target=covers -- wget -qO- http://localhost:8000 2>&1; sleep 10; echo "\$ kubectl logs covers -c helper$i"; k logs covers -c helper$i 2>&1; done
echo '$ kubectl get pods'; k get pods; } > helper.log 2>&1
docker exec dfz-d46-bookshop-control-plane kubectl --kubeconfig /etc/kubernetes/admin.conf delete namespace tools --wait=false >/dev/null
