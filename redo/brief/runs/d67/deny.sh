#!/bin/bash
# deny.sh: the word Deny, a check that does not answer, a lower request, the task, on the second Mac: redo/tools/m2.sh d67 lab redo/brief/runs/d67/deny.sh
cd "$(dirname "$0")/../../../.." || exit 1
OUT=$PWD/redo/brief/runs/d67/${1:-deny.log}
W=$(mktemp -d); export HOME=$W/home KUBECONFIG=$W/kube; mkdir -p "$HOME"
C=dfz-d67c-cargobird; cp -R labs/cargobird "$W/cargobird"; cd "$W/cargobird" || exit 1
trap 'kind delete cluster --name $C -q; docker rmi -f parcel-print:1.0 parcel-photo:1.0 >/dev/null 2>&1; docker image prune -f --filter label=dfz=d67 >/dev/null; rm -rf "$W"' EXIT
T0=$(date +%s)
run() { local t=$(date +%s); echo "\$ $1"; bash -c "${1//--name cargobird/--name $C}" 2>&1 | sed "s/dfz-d67c-//g"; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; echo "[$(( $(date +%s) - t )) s, at $(( $(date +%s) - T0 )) s]"; }
{
date +%F; docker info --format '{{.NCPU}} processors, Docker {{.ServerVersion}}'
up() { for i in $(seq 1 60); do kubectl rollout status deployment -n kyverno --timeout=5s >/dev/null 2>&1 && kubectl apply --dry-run=server -f team-label.yaml >/dev/null 2>&1 && break; sleep 3; done; echo "# Kyverno answers; restarts: $(kubectl get pods -n kyverno --no-headers | awk '{print $4}' | tr '\n' ' ')"; }
echo "## start"
run "kind create cluster --name cargobird --wait 90s >/dev/null 2>&1"
run "kubectl apply -f apps-named.yaml"
run "kubectl apply -f stamp-test.yaml"
run "kubectl wait -n cargo --for=condition=Available deployment --all --timeout=120s"
run "helm install kyverno kyverno --version 3.10.0 -f kyverno.yaml --repo https://kyverno.github.io/kyverno -n kyverno --create-namespace --wait >/dev/null"
sleep 20; up
run "kubectl apply -f team-label.yaml"
sleep 30
echo "## Kyverno does not answer (its Service finds no Pod), policy Audit, failurePolicy Ignore"
run "kubectl patch service kyverno-svc -n kyverno --type=merge -p '{\"spec\":{\"selector\":{\"away\":\"yes\"}}}'"
sleep 5
run "kubectl create deployment try-ignore -n cargo --image=registry.k8s.io/pause:3.10"
run "kubectl patch service kyverno-svc -n kyverno --type=merge -p '{\"spec\":{\"selector\":{\"away\":null}}}'"
sleep 5; up
echo "## the same with failurePolicy Fail (the normal value), still Audit"
run "sed 's/Ignore/Fail/' team-label.yaml | kubectl apply -f -"
sleep 20
run "kubectl patch service kyverno-svc -n kyverno --type=merge -p '{\"spec\":{\"selector\":{\"away\":\"yes\"}}}'"
sleep 5
run "kubectl create deployment try-fail -n cargo --image=registry.k8s.io/pause:3.10"
run "kubectl patch service kyverno-svc -n kyverno --type=merge -p '{\"spec\":{\"selector\":{\"away\":null}}}'"
sleep 5; up
run "kubectl delete deployment try-ignore -n cargo"
echo "## refuse"
run "sed -i.bak 's/Audit/Deny/' team-label.yaml; kubectl apply -f team-label.yaml"
sleep 20
up
run "kubectl apply -f apps.yaml"
run "kubectl create deployment new-app -n cargo --image=registry.k8s.io/pause:3.10"
echo "# an old app with no label under Deny: it runs on, a deleted Pod comes back, a change is refused"
run "kubectl get pods -n cargo -l app=stamp-test"
run "kubectl delete pod -n cargo -l app=stamp-test"
sleep 5
run "kubectl get pods -n cargo -l app=stamp-test"
run "kubectl set image deployment/stamp-test app=registry.k8s.io/pause:3.9 -n cargo"
run "kubectl scale deployment stamp-test -n cargo --replicas=2"
run "kubectl run one-pod -n cargo --image=registry.k8s.io/pause:3.10"
run "kubectl delete pod one-pod -n cargo"
run "kubectl delete deployment stamp-test -n cargo"
echo "## a lower request"
run "kubectl set resources deployment route-plan -n cargo --requests=cpu=500m"
run "kubectl rollout status deployment/route-plan -n cargo --timeout=60s"
sleep 35
run "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
echo "## the task: parcel-photo"
run "cp repaired/* service-template/ && cp -R service-template parcel-photo && cd parcel-photo && ./start.sh parcel-photo delivery && ./check.sh"
run "sed -i.bak 's/cpu: 100m/cpu: 50m/' parcel-photo/chart/parcel-photo/values.yaml"
run "docker build -q --label dfz=d67 -t parcel-photo:1.0 parcel-photo"
run "kind load docker-image parcel-photo:1.0 --name cargobird"
run "helm install parcel-photo parcel-photo/chart/parcel-photo -n cargo"
run "kubectl rollout status deployment/parcel-photo -n cargo --timeout=60s"
run "kubectl get pods -n cargo -o json | jq -r -f cost.jq"
run "kubectl get policyreports -n cargo"
date +%F; } > "$OUT" 2>&1
