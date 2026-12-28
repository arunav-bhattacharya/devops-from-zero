# Shared by the scripts of d42: a cluster with one node, its own name and kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-shop; W=$(mktemp -d); export KUBECONFIG=$W/kube; C=dfz-d42c-bookshop; I=dfz-d42c-shop:1.4
clean() { sed -e 's/dfz-d42c-shop/bookshop/g' -e 's/dfz-d42c-//g' -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
gone() { pkill -P $$ kubectl 2>/dev/null; command kind delete cluster --name $C -q; command docker rmi -f $I >/dev/null 2>&1; command docker image prune -f --filter label=dfz=d42c >/dev/null; rm -rf $W $W.bin; }
name() { command docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I docker.io/library/bookshop:1.4 >/dev/null; }
up() { trap gone EXIT; cp $LAB/* $W/; cd $W; docker build -q --label dfz=d42c -f Dockerfile.settings -t $I .
  kind create cluster --name $C 2>&1 | clean; kubectl wait --for=condition=Ready node --all --timeout=180s
  for n in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; [ $n = 200 ] && { echo "no cluster"; exit 1; }; sleep .3; done
  kind load docker-image $I --name $C 2>&1 | clean; name; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'{time.time()-$1:.1f} s')"; }
each() { for p in $(kubectl get pods -l app=bookshop -o jsonpath='{.items[*].metadata.name}'); do say kubectl exec $p -- printenv DELIVERY_PRICE; done; }
ready() { kubectl rollout status deployment/${1:-bookshop} ${2:+-n $2} --timeout=120s | tail -1; until [ -z "$(kubectl get pods ${2:+-n $2} -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ]; do sleep 1; done; }
