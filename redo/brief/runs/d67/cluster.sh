#!/bin/bash
# cluster.sh: the cluster part of the lesson, on the second Mac: redo/tools/m2.sh d67 lab redo/brief/runs/d67/cluster.sh [log]
cd "$(dirname "$0")/../../../.." || exit 1
OUT=$PWD/redo/brief/runs/d67/${1:-cluster.log}
W=$(mktemp -d); export HOME=$W/home KUBECONFIG=$W/kube; mkdir -p "$HOME"
C=dfz-d67-cargobird; cp -R labs/cargobird "$W/cargobird"; cd "$W/cargobird" || exit 1
trap 'kind delete cluster --name $C -q; docker rmi -f parcel-print:1.0 parcel-photo:1.0 >/dev/null 2>&1; docker image prune -f --filter label=dfz=d67 >/dev/null; rm -rf "$W"' EXIT
T0=$(date +%s)
run() { local t=$(date +%s); echo "\$ $1"; bash -c "${1//--name cargobird/--name $C}" 2>&1 | sed "s/dfz-d67-//g"; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; echo "[$(( $(date +%s) - t )) s, at $(( $(date +%s) - T0 )) s]"; }
{
date +%F; docker info --format '{{.NCPU}} processors, Docker {{.ServerVersion}}'
echo "## start"
run "kind create cluster --name cargobird --wait 90s"
run "kubectl apply -f apps.yaml"
run "kubectl wait -n cargo --for=condition=Available deployment --all --timeout=120s"
run "kubectl get pods -n cargo -L team"
run "kubectl get deployments -n cargo -L team"
run "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
echo "## the new service"
cp -R service-template parcel-print; cp repaired/* parcel-print/
run "cd parcel-print && ./start.sh parcel-print print"
run "docker build -q --label dfz=d67 -t parcel-print:1.0 parcel-print"
run "kind load docker-image parcel-print:1.0 --name cargobird"
run "helm install parcel-print parcel-print/chart/parcel-print -n cargo"
run "kubectl rollout status deployment/parcel-print -n cargo --timeout=60s"
run "kubectl get pods -n cargo -L team"
run "kubectl run ask -n cargo --rm -i --restart=Never --image=python:3.13-slim -q -- python -c 'import urllib.request as u; print(u.urlopen(\"http://parcel-print\").read().decode())'"
echo "## the policy"
run "helm install kyverno kyverno --version 3.10.0 -f kyverno.yaml --repo https://kyverno.github.io/kyverno -n kyverno --create-namespace --wait"
sleep 15
run "kubectl apply -f team-label.yaml"
for i in 1 2 3 4 5 6 7 8 9 10 11 12; do n=$(kubectl get policyreports -n cargo --no-headers 2>/dev/null | wc -l | tr -d ' '); echo "after $((i*10-10)) s: $n reports"; [ "$n" = 7 ] && break; sleep 10; done
run "kubectl get policyreports -n cargo"
run "kubectl get policyreports -n cargo -o json | jq -r '.items[] | select(.summary.fail > 0) | .scope.name'"
run "kubectl get policyreports -n cargo -o json | jq '.items[0]'"
echo "## a new app with no team, while the policy only reports"
run "kubectl create deployment stamp-test -n cargo --image=registry.k8s.io/pause:3.10"
sleep 30
run "kubectl get policyreports -n cargo"
run "kubectl delete deployment stamp-test -n cargo"
echo "## the names"
run "diff apps.yaml apps-named.yaml"
run "kubectl apply -f apps-named.yaml"
run "kubectl wait -n cargo --for=condition=Available deployment --all --timeout=120s"
sleep 45
run "kubectl get pods -n cargo -L team"
run "kubectl get policyreports -n cargo"
run "kubectl get policyreports -n cargo -o json | jq -r '.items[] | select(.summary.fail > 0) | .scope.name'"
echo "## the cost"
run "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
run "kubectl get pods -A -o json | jq -r -f cost.jq"
run "kubectl describe node | grep -A 6 'Allocated resources'"
run "kubectl get pods -A -o custom-columns=NS:.metadata.namespace,NAME:.metadata.name,CPU:.spec.containers[*].resources.requests.cpu"
echo "## the worked example: an app with no name, the policy still reports only"
run "kubectl apply -f stamp-test.yaml"
sleep 10
run "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
run "kubectl get pods -n cargo -l '!team'"
run "kubectl get deployment stamp-test -n cargo"
run "kubectl get deployment stamp-test -n cargo -o jsonpath='{.metadata.managedFields[0].manager}'"
run "kubectl scale deployment stamp-test -n cargo --replicas=0"
sleep 35
run "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
run "kubectl get deployment stamp-test -n cargo"
run "kubectl scale deployment stamp-test -n cargo --replicas=1"
date +%F; } > "$OUT" 2>&1
