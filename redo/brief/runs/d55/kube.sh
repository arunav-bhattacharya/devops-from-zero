# kube.sh: where a log goes in Kubernetes: after a crash, and after a new version. One kind node, the images of the lab
C=dfz-d55; export KUBECONFIG=$(mktemp); trap 'kind delete cluster --name $C; docker rmi dfz-d55-k:1.4 dfz-d55-k:1.5 >/dev/null' EXIT
docker build -q -t dfz-d55-k:1.4 labs/train-tickets; docker tag dfz-d55-k:1.4 dfz-d55-k:1.5
kind create cluster --name $C --image kindest/node:v1.37.0 --wait 120s -q; kind load docker-image dfz-d55-k:1.4 dfz-d55-k:1.5 --name $C -q
say() { echo "\$ $*"; "$@" 2>&1; }
{
kubectl create deployment tickets --image=dfz-d55-k:1.4; kubectl rollout status deployment/tickets --timeout=120s
P=$(kubectl get pods -l app=tickets -o jsonpath='{.items[0].metadata.name}')
say kubectl get pods
say kubectl logs $P
say kubectl exec $P -- sh -c 'kill 1'
sleep 8
say kubectl get pods
say kubectl logs deploy/tickets --previous
say kubectl set image deployment/tickets dfz-d55-k=dfz-d55-k:1.5
kubectl rollout status deployment/tickets --timeout=120s; sleep 12
say kubectl get pods
say kubectl logs $P
} | sed 's/dfz-d55-k/tickets/g' > redo/brief/runs/d55/kube.log 2>&1
