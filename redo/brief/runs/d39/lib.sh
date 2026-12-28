# Shared by the scripts of d39: a cluster with its own name, its own kubeconfig, and the names of the lesson in the log.
ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd); LAB=$ROOT/labs/bookshop-reader; W=$(mktemp -d); export KUBECONFIG=$W/kube; C=dfz-d39-bookshop; I=dfz-d39-reader
clean() { sed -e 's/dfz-d39-//g' -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g' -e 's/20390/8000/g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
up() { trap 'command kind delete cluster --name $C -q; command docker rmi -f $I:1.0 $I:2.0 >/dev/null 2>&1; rm -rf $W' EXIT
  cp $LAB/* $W/; cd $W; docker build -q -t $I:1.0 . >/dev/null
  echo '$ kind create cluster --name bookshop'; kind create cluster --name $C 2>&1 | clean; kubectl wait --for=condition=Ready node --all --timeout=90s >/dev/null
  for _ in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .3; done; }
load() { echo '$ kind load docker-image reader:1.0 --name bookshop'; kind load docker-image $I:1.0 --name $C 2>&1 | clean; docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I:1.0 docker.io/library/reader:1.0 >/dev/null; }
