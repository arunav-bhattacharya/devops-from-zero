#!/bin/bash
# The commands of the page that the other runs used with variables: each one exactly as printed (only the Pod name and the container id are of this run)
r(){ echo "\$ $*"; bash -c "$*" 2>&1 | tail -6; echo "[exit ${PIPESTATUS[0]}]"; }
r "docker info | grep -i cgroup"
P=$(kubectl get pods -o name | head -1 | cut -d/ -f2)
r "kubectl delete pod $P"; sleep 3; r "kubectl get pods"
r "docker exec devops-control-plane mv /etc/kubernetes/manifests/kube-scheduler.yaml /root/"; sleep 5
r "kubectl scale deployment web --replicas=4"; sleep 4; r "kubectl get pods -o wide"
r "docker exec devops-control-plane mv /root/kube-scheduler.yaml /etc/kubernetes/manifests/"; sleep 12; r "kubectl get pods"
C=$(docker exec devops-worker2 crictl ps --name nginx -q | head -1)
r "docker exec devops-worker2 crictl stop $C"; sleep 4; r "kubectl get pods"
r "docker stop devops-worker"; sleep 2; r "docker start devops-worker"; sleep 3; r "kubectl get nodes"
r "kind delete cluster --name devops"
cd labs/hello-devops
r "kind create cluster --name devops --config kind-config.yaml"; r "kubectl get nodes"
r "kind delete cluster --name devops"; r "kind get clusters"
