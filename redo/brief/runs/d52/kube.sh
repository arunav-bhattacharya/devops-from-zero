#!/bin/bash
# kube.sh LAB VALUES: the step about Kubernetes, in a kind cluster of its own (dfz-d52), with the chart kube-prometheus-stack.
# The print has the normal names. VALUES is runs/d52/values.yaml: only the Operator and one Prometheus.
LAB=$1; VALUES=$2; export KUBECONFIG=$(mktemp); C=dfz-d52
trap 'kill $PF 2>/dev/null; kind delete cluster --name $C >/dev/null 2>&1; rm -f $KUBECONFIG' EXIT
kind create cluster --name $C --image kindest/node:v1.37.0 --wait 120s >&2 || exit 1
kind load docker-image prom/prometheus:v3.16.0 --name $C >&2
helm install monitoring oci://ghcr.io/prometheus-community/charts/kube-prometheus-stack --version 96.11.1 -n monitoring --create-namespace -f "$VALUES" --wait --timeout 6m >&2 || exit 1
for i in $(seq 60); do kubectl -n monitoring get pod prometheus-monitoring-kube-prometheus-prometheus-0 >/dev/null 2>&1 && break; sleep 3; done
kubectl -n monitoring wait --for=condition=Ready pod/prometheus-monitoring-kube-prometheus-prometheus-0 --timeout=240s >&2 || exit 1
kubectl create namespace shop >&2
kubectl -n monitoring port-forward svc/prometheus-operated 20524:9090 >/dev/null 2>&1 & PF=$!
cd "$LAB"; sleep 5
run() { printf '$ %s\n' "$1"; eval "${1//localhost:9090/localhost:20524}" 2>&1; }
RULES="curl -s localhost:9090/api/v1/rules | jq -r '.data.groups[].name'"
run "kubectl apply -f kubernetes/prometheusrule.yaml"
run "kubectl -n shop get prometheusrule"
echo "## 180 seconds later"; sleep 180
run "$RULES"
run "kubectl -n shop get events"
run "kubectl -n monitoring get prometheus -o jsonpath='{.items[0].spec.ruleSelector}'"; echo
run "kubectl -n shop label prometheusrule bookshop release=monitoring"
T=$(date +%s); until eval "${RULES//localhost:9090/localhost:20524}" | grep -q bookshop; do sleep 2; [ $(($(date +%s) - T)) -gt 300 ] && break; done
echo "## $(($(date +%s) - T)) seconds later"
run "$RULES"
run "kubectl get prometheusrule -A --show-labels"
