#!/bin/bash
# Makes the cluster, brings in the two helpers (visitors and phone), and installs Argo CD: the small kind, with no web page.
set -e
cd "$(dirname "$0")/.."
export KIND_EXPERIMENTAL_DOCKER_NETWORK=final
kind create cluster --name bookshop-final --config cluster.yaml --wait 180s
docker build -q -t final-tools:1 tools > /dev/null
kind load docker-image final-tools:1 --name bookshop-final
kubectl create namespace argocd > /dev/null
kubectl apply -n argocd --server-side \
  -f https://raw.githubusercontent.com/argoproj/argo-cd/v3.6.7/manifests/core-install.yaml > /dev/null
kubectl -n argocd rollout status deployment/argocd-repo-server --timeout=600s
kubectl -n argocd rollout status statefulset/argocd-application-controller --timeout=600s
kubectl apply -f groups/project.yaml > /dev/null
echo "ready: the cluster and Argo CD"
