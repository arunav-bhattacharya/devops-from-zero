#!/bin/bash
# The image of Sam in the cluster: the same commands as steps 8, 16, 17 and 18 of the film. Log: sam-image.log
cd "$(dirname "$0")"; ROOT=$(cd ../../../..; pwd); T=$(mktemp -d); say() { echo "\$ $*"; "$@" 2>&1; }
kind get clusters 2>/dev/null | grep -qx devops && { echo "a cluster devops is there: stop"; exit 1; }
printf 'FROM nginx:1.28\nCOPY index.html /usr/share/nginx/html/\n' > $T/Dockerfile; echo '<h1>Bookshop, open all night</h1>' > $T/index.html
docker build -q -t bookshop:1.1 $T
kind create cluster --name devops --config $ROOT/labs/hello-devops/kind-config.yaml -q; kubectl wait --for=condition=Ready node --all --timeout=90s >/dev/null
say kind load docker-image bookshop:1.1 --name devops
say kubectl create deployment web --image=bookshop:1.1 --replicas=3
say kubectl get pods; sleep 1; say kubectl get pods -o wide
P=$(kubectl get pods -o name | head -1); say kubectl delete $P; say kubectl get pods; sleep 1; say kubectl get pods -o wide
kubectl get events -o custom-columns=R:.reason,M:.message | grep -m2 -iE "pulled"
kubectl exec deploy/web -- cat /usr/share/nginx/html/index.html
kind delete cluster --name devops -q; docker rmi bookshop:1.1 >/dev/null; rm -r $T; echo end
