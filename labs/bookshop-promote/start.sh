#!/bin/bash
# Starts the practice system: a registry, a cluster with two places, and a Git server.
# The variables are only for a computer on which these names or ports are in use.
set -e
cd "$(dirname "$0")"
P=${PREFIX:-}; C=${P}bookshop-places; R=${P}bookshop-registry; G=${P}bookshop-git
export KIND_EXPERIMENTAL_DOCKER_NETWORK=${NETWORK:-kind}

kind create cluster --name "$C" --config cluster.yaml --wait 180s
docker run -d --name "$R" --network "$KIND_EXPERIMENTAL_DOCKER_NETWORK" -p "${REGISTRY_PORT:-5001}:5000" registry:3.1.5
docker build -q -t "$G:1" git-server
docker run -d --name "$G" --network "$KIND_EXPERIMENTAL_DOCKER_NETWORK" --network-alias bookshop-git -p "${GIT_PORT:-8048}:8000" "$G:1"

# In a server of the cluster, "localhost" is the server itself. So tell each one where the registry is.
for node in $(kind get nodes --name "$C"); do
  docker exec "$node" mkdir -p /etc/containerd/certs.d/localhost:5001
  echo "[host.\"http://$R:5000\"]" |
    docker exec -i "$node" cp /dev/stdin /etc/containerd/certs.d/localhost:5001/hosts.toml
done
kubectl create namespace test
kubectl create namespace prod
echo "ready: the registry, the cluster and the Git server"
