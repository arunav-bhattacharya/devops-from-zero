#!/bin/bash
# Asks Argo CD to read Git now, and waits until the place runs your last commit of main.
# ./follow.sh prod
set -e
app=bookshop-$1; commit=$(git rev-parse main)
for try in 1 2 3 4 5 6 7 8 9 10 11 12; do
  argocd app get "$app" --refresh > /dev/null
  [ "$(kubectl get -n argocd application "$app" -o jsonpath='{.status.sync.revision}')" = "$commit" ] && break
  [ $try = 12 ] && { echo "Argo CD does not see the commit ${commit:0:7}"; exit 1; }
  sleep 5
done
kubectl wait -n argocd "application/$app" --for=jsonpath='{.status.sync.status}'=Synced --timeout=300s > /dev/null
for try in 1 2 3; do   # on a busy computer, the first look can lose its connection
  kubectl rollout status -n "$1" deployment/bookshop --timeout=100s > /dev/null 2>&1 && break
  [ $try = 3 ] && { echo "$1: the new copies are not ready"; exit 1; }
done
sleep 5   # the Service needs a moment to forget the old copies
kubectl get -n argocd application "$app"
