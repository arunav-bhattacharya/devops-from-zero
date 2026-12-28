#!/bin/bash
# The fresh check: 150 customers on two copies with the limit of the page (512 MiB), three runs, on the second Mac.
export DOCKER_CONFIG="${DOCKER_CONFIG:-$HOME/.docker}" DOCKER_HOST="${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')}"
export HOME=$(mktemp -d); V=t; exec > "$(dirname "$0")/two.log" 2>&1
. "$(dirname "$0")/lib.sh"; up; begin
for i in 1 2 3; do echo "## run $i: 150 customers, then one copy of three goes away"; fresh bookshop-health.yaml; sleep 10; kubectl exec crowd -- python crowd.py 150 60 & Q=$!; sleep 20; kubectl scale deployment/bookshop --replicas=2; wait $Q; kubectl get pods $P; mem; done
kubectl get deployment bookshop -o jsonpath='{.spec.template.spec.containers[0].resources}'; echo; echo end
