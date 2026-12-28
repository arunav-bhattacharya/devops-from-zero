# Shared by the scripts of d40: a cluster with its own name, its own kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-shop; W=$(mktemp -d); export KUBECONFIG=$W/kube; C=dfz-d40-bookshop; I=dfz-d40-shop
clean() { sed -e "s/$I/bookshop/g" -e 's/dfz-d40-//g' -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g' -e 's/20400/8000/g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
gone() { pkill -P $$ kubectl 2>/dev/null; command kind delete cluster --name $C -q; command docker rmi -f $I:1.1 $I:1.2 $I:1.3 >/dev/null 2>&1; rm -rf $W $W.bin; }
name() { docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I:$1 docker.io/library/bookshop:$1 >/dev/null; }
up() { trap gone EXIT; cp $LAB/* $W/; cd $W; for v in "$@"; do docker build -q -t $I:$v --build-arg VERSION=$v . >/dev/null; done
  kind create cluster --name $C 2>&1 | clean; kubectl wait --for=condition=Ready node --all --timeout=120s >/dev/null
  for _ in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .3; done
  kind load docker-image $(for v in "$@"; do echo $I:$v; done) redis:8.10.3 --name $C 2>&1 | clean; for v in "$@"; do name $v; done; }
