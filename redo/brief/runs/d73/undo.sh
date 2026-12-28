#!/usr/bin/env bash
# The part "Go deeper": what the numbers of the versions are after each undo. No customers. turn.py kube 2 -- bash undo.sh
set -uo pipefail
cd "$(dirname "$0")/../../../.."; R=$PWD/redo/brief/runs/d73; C=dfz-d73-undo; export KUBECONFIG=$(mktemp); exec > >(tee "$R/undo.log") 2>&1
end() { kind delete cluster --name $C >/dev/null 2>&1; docker rmi -f bookshop:2.3 bookshop:2.4 bookshop:2.5 >/dev/null 2>&1; rm -f "$KUBECONFIG"; }
trap end EXIT
kind create cluster --name $C --wait 90s >/dev/null 2>&1 || exit 1
bash labs/first-thirty/cluster/build.sh >/dev/null && kind load docker-image bookshop:2.3 bookshop:2.4 bookshop:2.5 --name $C >/dev/null 2>&1 || exit 1
cd labs/first-thirty/cluster
go() { echo "\$ $*"; "$@" | grep -v '^$'; kubectl rollout status deployment/bookshop --timeout=90s >/dev/null; kubectl get deployment bookshop -o jsonpath='now: {.spec.template.spec.containers[0].image}{"\n"}'; }
go kubectl apply -f bookshop.yaml
go kubectl set image deployment/bookshop shop=bookshop:2.4
go kubectl rollout undo deployment/bookshop
go kubectl set image deployment/bookshop shop=bookshop:2.5
go kubectl rollout history deployment/bookshop
go kubectl rollout history deployment/bookshop --revision=3
go kubectl rollout undo deployment/bookshop
go kubectl rollout history deployment/bookshop
go kubectl rollout undo deployment/bookshop
go kubectl rollout history deployment/bookshop
go kubectl rollout undo deployment/bookshop --to-revision=5
go kubectl rollout undo deployment/bookshop --to-revision=5
