# Shared by the scripts of d46: a cluster with its own name and kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-broken; W=$(mktemp -d); mkdir -p $W/home; export KUBECONFIG=$W/kube C=dfz-d46$V-bookshop
D=$W/lab; IM="dfz-d46$V-shop:3.0 dfz-d46$V-covers:1.0"
clean() { sed -e 's/dfz-d46[a-z]*-shop/bookshop/g' -e 's/dfz-d46[a-z]*-//g' -e "s#$D#<this folder>#g" -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z0-9]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; local c=${PIPESTATUS[0]}; [ $c = 0 ] || echo "[exit $c]"; }
sh_() { echo "\$ $1"; bash -c "$1" 2>&1 | clean; local c=${PIPESTATUS[0]}; [ $c = 0 ] || echo "[exit $c]"; }
gone() { command kind delete cluster --name $C -q; docker rmi -f $IM >/dev/null 2>&1; docker image prune -f --filter label=dfz=d46$V >/dev/null; rm -rf "$W"; }
names() { for n in $(command kind get nodes --name $C); do for i in shop:3.0=bookshop:3.0 covers:1.0=covers:1.0; do docker exec $n ctr -n k8s.io images tag docker.io/library/dfz-d46$V-${i%=*} docker.io/library/${i#*=} >/dev/null; done; done; }
up() { trap gone EXIT; mkdir -p $D; cp -R $LAB/. $D/; cd $D
  docker build -q --label dfz=d46$V -t dfz-d46$V-shop:3.0 .; docker build -q --label dfz=d46$V -t dfz-d46$V-covers:1.0 -f Dockerfile.covers .
  for n in 1 2 3 no; do [ $n = no ] && { echo "no cluster" >&2; exit 1; }; kind create cluster --name $C --wait 120s "$@" > $W/kind.txt 2>&1 && break; tail -5 $W/kind.txt >&2; kind delete cluster --name $C -q; sleep 30; done
  for _ in $(seq 100); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .5; done
  kind load docker-image $IM --name $C 2>&1 | clean; names; }
pod() { kubectl get pods -l app=$1 --sort-by=.metadata.creationTimestamp -o name | tail -1 | cut -d/ -f2; }
roll() { say kubectl rollout status deployment/$1 --timeout=90s; for _ in $(seq 40); do [ -z "$(kubectl get pods -l app=$1 -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ] && break; sleep 1; done; }
status() { for _ in $(seq ${3:-60}); do kubectl get pods -l app=$1 --no-headers | grep -q "$2" && break; sleep 1; done; }
