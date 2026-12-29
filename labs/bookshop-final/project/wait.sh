#!/bin/bash
# Waits for your last push: first for the pipeline, then for Argo CD. It gives up after ten minutes.
cd "$(dirname "$0")" || exit 2
try() { for i in $(seq 120); do bash "$1" > /dev/null 2>&1 && return 0; sleep 5; done; bash "$1"; exit 1; }
git fetch -q
git rev-parse -q --verify origin/main > /dev/null || { echo "nothing is in Git yet: git push -u origin main"; exit 1; }
for i in $(seq 120); do
  [ "$(jq -r .commit .runner/last.json 2> /dev/null)" = "$(git log -1 --format=%H origin/main -- shop pipeline)" ] && break
  sleep 5
done
git pull -q --rebase
try checks/03-build-pipeline.sh
kubectl --context kind-bookshop-final -n argocd get application shop > /dev/null 2>&1 ||
  { echo "the pipeline is ready"; exit 0; }
./now.sh > /dev/null
try checks/06-run-argocd.sh
for i in $(seq 30); do   # an old copy can stay a few seconds longer
  [ "$(kubectl --context kind-bookshop-final -n shop get pods -l app=bookshop -o name | wc -l)" -le 2 ] && break
  sleep 2
done
echo "the pipeline and Argo CD are ready"
