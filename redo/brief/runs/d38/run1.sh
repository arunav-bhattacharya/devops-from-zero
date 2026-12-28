#!/bin/bash
# Real run for the lesson "Why Kubernetes". Own kubeconfig: ~/.kube is not touched.
export KUBECONFIG=/private/tmp/claude-501/s/313854131829/scratchpad/run/kubeconfig
cd /private/tmp/claude-501/s/313854131829/scratchpad/run
ts(){ python3 -c 'import time;print("%.1f"%time.time())'; }
say(){ echo; echo "### $* [$(ts)]"; }
docker info 2>/dev/null | grep -i cgroup
say pull image; time docker pull -q $(kind build node-image --help >/dev/null 2>&1; echo) 2>/dev/null
say create; time kind create cluster --name devops --config "$(git rev-parse --show-toplevel)"/labs/hello-devops/kind-config.yaml 2>&1
say nodes; kubectl get nodes -o wide
sleep 20
kubectl get nodes
say docker ps; docker ps --filter name=devops
say kube-system; kubectl get pods -n kube-system -o wide
say deployment
kubectl create deployment web --image=nginx:1.28 --replicas=3; T0=$(ts); kubectl get pods
until [ "$(kubectl get pods -l app=web --no-headers | grep -c '1/1')" = 3 ]; do sleep .3; done; T1=$(ts)
echo "created -> 3 ready: $(python3 -c "print(round($T1-$T0,1))") s"
kubectl get pods -o wide
kubectl get events --sort-by=.metadata.creationTimestamp -o custom-columns=FROM:.reportingComponent,REASON:.reason,MESSAGE:.message
kubectl get deployment web -o jsonpath='{"spec.replicas="}{.spec.replicas}{" status.readyReplicas="}{.status.readyReplicas}{"\n"}'
docker images kindest/node
docker stats --no-stream --format '{{.Name}} {{.MemUsage}}' | grep devops
