# Shared by the scripts of d45: a cluster with one node, its own name and kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-chart; W=$(mktemp -d); mkdir -p $W/home; export KUBECONFIG=$W/kube C=dfz-d45$V-bookshop
# a scratch home for helm: nothing of it goes into the real one
export HELM_CACHE_HOME=$W/home/cache HELM_CONFIG_HOME=$W/home/config HELM_DATA_HOME=$W/home/data
D=$W/lab; IM="dfz-d45$V-shop:2.0 dfz-d45$V-shop:2.1"
clean() { sed -e 's/dfz-d45[a-z]*-shop/bookshop/g' -e 's/dfz-d45[a-z]*-//g' -e "s#$D#<this folder>#g" -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z0-9]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; local c=${PIPESTATUS[0]}; [ $c = 0 ] || echo "[exit $c]"; }
sh_() { echo "\$ $1"; bash -c "$1" 2>&1 | clean; local c=${PIPESTATUS[0]}; [ $c = 0 ] || echo "[exit $c]"; }
gone() { command kind delete cluster --name $C -q; docker rmi -f $IM >/dev/null 2>&1; docker image prune -f --filter label=dfz=d45$V >/dev/null; rm -rf "$W"; }
names() { for v in 2.0 2.1; do docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/dfz-d45$V-shop:$v docker.io/library/bookshop:$v >/dev/null; done; }
up() { trap gone EXIT; mkdir -p $D; cp -R $LAB/. $D/; cd $D
  for v in 2.0 2.1; do docker build -q --label dfz=d45$V --build-arg VERSION=$v -t dfz-d45$V-shop:$v .; done
  # many clusters start at one moment on that Mac, so try three times, and stop with an error if there is none
  for n in 1 2 3 no; do [ $n = no ] && { echo "no cluster" >&2; exit 1; }; kind create cluster --name $C --wait 90s > $W/kind.txt 2>&1 && break; tail -5 $W/kind.txt >&2; kind delete cluster --name $C -q; sleep 30; done
  for _ in $(seq 100); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .5; done
  kind load docker-image $IM --name $C 2>&1 | clean; names; }
ready() { kubectl rollout status deployment/bookshop -n ${1:-default} --timeout=120s | tail -1; for _ in $(seq 60); do [ -z "$(kubectl get pods -n ${1:-default} -l app=bookshop -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ] && break; sleep 1; done; sleep 5; }
GET="kubectl get deployment bookshop"; PAGE="kubectl exec customers -- python page.py"; ORD="kubectl exec customers -- python orders.py"
