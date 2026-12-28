#!/bin/bash
# early.sh: why the sum of the teams can be too high: the list directly after a change, and after kubectl rollout status. redo/tools/m2.sh d67 lab redo/brief/runs/d67/early.sh
cd "$(dirname "$0")/../../../.." || exit 1
OUT=$PWD/redo/brief/runs/d67/early.log
W=$(mktemp -d); export HOME=$W/home KUBECONFIG=$W/kube; mkdir -p "$HOME"; C=dfz-d67e-cargobird; cd labs/cargobird || exit 1
trap 'kind delete cluster --name $C -q; rm -rf "$W"' EXIT
run() { echo "\$ $1"; bash -c "$1" 2>&1; }
{
date +%F; docker info --format '{{.NCPU}} processors, Docker {{.ServerVersion}}'
kind create cluster --name $C --wait 180s -q
run "kubectl apply -f apps.yaml"
run "kubectl rollout status deployment -n cargo --timeout=300s"
run "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
echo "## the names: the list at once"
run "kubectl apply -f apps-named.yaml; kubectl get pods -n cargo -o json | jq -r -f cost.jq; kubectl get pods -n cargo -L team"
echo "## kubectl wait for Available is no help: the old Pods are available"
run "kubectl wait -n cargo --for=condition=Available deployment --all --timeout=120s; kubectl get pods -n cargo -o json | jq -r -f cost.jq"
echo "## after kubectl rollout status, five times"
run "kubectl rollout status deployment -n cargo --timeout=300s; kubectl get pods -n cargo -o json | jq -r -f cost.jq"
for i in 1 2 3 4; do kubectl apply -f apps.yaml >/dev/null; kubectl rollout status deployment -n cargo --timeout=300s >/dev/null; kubectl apply -f apps-named.yaml >/dev/null; echo "at once: $(kubectl get pods -n cargo -o json | jq -r -f cost.jq | tail -1)"; kubectl rollout status deployment -n cargo --timeout=300s >/dev/null; echo "after rollout status: $(kubectl get pods -n cargo -o json | jq -r -f cost.jq | tail -1)"; done
date +%F; } > "$OUT" 2>&1
