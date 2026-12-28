#!/bin/bash
# The lines of the page that the film does not show. A small cluster of its own, about one minute.
cd "$(dirname "$0")"; k="kubectl --context kind-page"; say() { echo; echo "\$ $*"; "$@" 2>&1; }
( docker rm -f once again >/dev/null 2>&1; docker run -d --name once nginx:1.28 >/dev/null; docker run -d --name again --restart always nginx:1.28 >/dev/null; sleep 2; docker exec once nginx -s stop; docker exec again nginx -s stop; sleep 3; echo "## both programs stopped"; docker ps -a --filter name=once --filter name=again --format 'table {{.Names}}\t{{.Status}}'; docker stop again >/dev/null; sleep 3; echo "## again: docker stop by hand"; docker ps -a --filter name=again --format 'table {{.Names}}\t{{.Status}}'; docker rm -f once again >/dev/null ) > page-docker.log 2>&1 &
kind create cluster --name page -q; $k wait --for=condition=Ready node --all --timeout=90s >/dev/null; kind load docker-image nginx:1.28 --name page >/dev/null 2>&1
say $k apply -f web.yaml; $k rollout status deployment web --timeout=60s | tail -1; say $k apply -f web.yaml
say $k get deployment web -o jsonpath='spec {.spec.replicas}, status {.status.readyReplicas}'
echo; say $k scale deployment web --replicas=5; sleep 4; say $k get deployment web; say $k scale deployment web --replicas=2; sleep 4; say $k get deployment web
echo; echo "## a change by hand in a container"; P=$($k get pods -o jsonpath='{.items[0].metadata.name}'); say $k exec $P -- sh -c 'echo repaired > /usr/share/nginx/html/index.html; cat /usr/share/nginx/html/index.html'; say $k delete pod $P; sleep 2; N=$($k get pods --sort-by=.metadata.creationTimestamp -o jsonpath='{.items[-1:].metadata.name}'); say $k exec $N -- sh -c 'head -4 /usr/share/nginx/html/index.html'
echo "## a Pod with no Deployment"; say $k run solo --image=nginx:1.28; $k wait --for=condition=Ready pod/solo --timeout=30s >/dev/null; say $k delete pod solo; sleep 3; say $k get pods
echo "## stop an app"; say $k scale deployment web --replicas=0; sleep 4; say $k get pods; say $k get deployment web; say $k delete deployment web
wait; kind delete cluster --name page -q
