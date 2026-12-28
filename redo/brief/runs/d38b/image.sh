#!/bin/bash
# a real image: built, changed, run, pushed to a registry of its own, and started in a cluster of its own (own names, own settings file)
D=/tmp/d38-image; cd $D/bookshop; export KUBECONFIG=$D/config; t() { /usr/bin/time -p "$@" 2>&1; }
echo "## files"; ls -l; cat Dockerfile index.html
echo "## docker"; docker version --format 'client {{.Client.Version}} server {{.Server.Version}}'; docker info --format '{{.OperatingSystem}} | containerd {{.ContainerdCommit.ID}} | runtime {{.DefaultRuntime}} | driver {{.Driver}}'
echo "## base"; docker pull -q nginx:1.28; docker image inspect nginx:1.28 --format 'layers {{len .RootFS.Layers}} size {{.Size}}'
echo "## first build"; t docker build --no-cache --progress=plain -t bookshop:1.0 .
echo "## image"; docker images bookshop; docker image inspect bookshop:1.0 --format 'layers {{len .RootFS.Layers}} size {{.Size}}'; docker history bookshop:1.0 --format '{{.Size}}\t{{.CreatedBy}}' | cut -c1-110
echo "## change the page, second build"; echo '<h1>Bookshop, open all night</h1>' > index.html; t docker build --progress=plain -t bookshop:1.1 .; docker history bookshop:1.1 --format '{{.Size}}\t{{.CreatedBy}}' | head -2 | cut -c1-110
echo "## the plain output"; docker build -t bookshop:1.1 . 2>&1 | tail -12
echo "## run"; docker run -d --name d38-shop -p 18080:80 bookshop:1.1 | cut -c1-12; sleep 1; curl -s localhost:18080; docker rm -f d38-shop
echo "## registry"; docker run -d --name d38-registry -p 15001:5000 registry:2 | cut -c1-12; sleep 1; docker tag bookshop:1.1 localhost:15001/bookshop:1.1; t docker push localhost:15001/bookshop:1.1; curl -s localhost:15001/v2/_catalog
echo "## cluster"; kind create cluster --name d38img 2>&1 | tail -1; kubectl get nodes -o wide | cut -c1-200; docker exec d38img-control-plane sh -c 'which docker || echo "no docker on the node"; which containerd'
kind load docker-image bookshop:1.1 --name d38img 2>&1 | tail -1; kubectl create deployment web --image=bookshop:1.1 --replicas=3; kubectl rollout status deployment web --timeout=90s | tail -1; kubectl get pods; kubectl exec deployment/web -- curl -s localhost
echo "## clean"; kind delete cluster --name d38img 2>&1 | tail -1; docker rm -f d38-registry; docker rmi localhost:15001/bookshop:1.1 bookshop:1.0 bookshop:1.1 | tail -1
