#!/bin/bash
# Builds the practice cluster: one control plane and four small machines. Two of them are switched off at the end.
set -euo pipefail
cd "$(dirname "$0")"
NAME=${CLUSTER:-recipes}
IMAGE=${IMAGE:-bookshop-recipes:1.0}

# In kind, each machine sees all processors of your Docker. So we take away all but 1.1 processors.
# 0.1 goes to the network helper of the machine. One processor is left: four places of 250m.
CORES=$(docker info --format '{{.NCPU}}')
[ "$CORES" -ge 2 ] || { echo "Docker needs two processors or more."; exit 1; }
CONFIG=$(mktemp)
trap 'rm -f "$CONFIG"' EXIT
cat > "$CONFIG" <<Y
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
name: $NAME
kubeadmConfigPatches:
  - |
    kind: KubeletConfiguration
    systemReserved:
      cpu: "$((CORES * 1000 - 1100))m"
nodes:
  - role: control-plane
  - role: worker
  - role: worker
  - role: worker
  - role: worker
Y

docker build -q -t "$IMAGE" . > /dev/null
kind create cluster --config "$CONFIG" --image "${NODE_IMAGE:-kindest/node:v1.37.0}" --wait 120s
kubectl wait --for=condition=Ready node --all --timeout=180s > /dev/null
kind load docker-image "$IMAGE" --name "$NAME"

# The name server of the cluster needs places too. Keep it on the control plane.
kubectl -n kube-system patch deployment coredns --type merge \
  -p '{"spec":{"template":{"spec":{"nodeSelector":{"node-role.kubernetes.io/control-plane":""}}}}}' > /dev/null
kubectl -n kube-system rollout status deployment/coredns --timeout=180s > /dev/null

for n in 3 4; do
  kubectl drain "$NAME-worker$n" --ignore-daemonsets --delete-emptydir-data --force > /dev/null 2>&1
  kubectl delete node "$NAME-worker$n" > /dev/null
  docker stop "$NAME-worker$n" > /dev/null
done
echo "Ready. Two machines are on, and two are off."
