# Shared by the scripts of d41: a cluster with its own name and kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-shop; W=$(mktemp -d); export KUBECONFIG=$W/kube; C=dfz-d41c-bookshop
clean() { sed -e 's/dfz-d41c-shop/bookshop/g' -e 's/dfz-d41c-//g' -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
gone() { pkill -P $$ kubectl 2>/dev/null; command kind delete cluster --name $C -q; command docker rmi -f dfz-d41c-shop:1.3 dfz-d41c-prices:1.0 >/dev/null 2>&1; rm -rf $W $W.bin; }
name() { for n in $(command kind get nodes --name $C); do command docker exec $n ctr -n k8s.io images tag docker.io/library/dfz-d41c-shop:1.3 docker.io/library/bookshop:1.3; command docker exec $n ctr -n k8s.io images tag docker.io/library/dfz-d41c-prices:1.0 docker.io/library/prices:1.0; done >/dev/null; }
up() { trap gone EXIT; cp $LAB/* $W/; cd $W
  docker build -q -f Dockerfile.prices --target prices -t dfz-d41c-prices:1.0 . ; docker build -q -f Dockerfile.prices --target shop -t dfz-d41c-shop:1.3 .
  kind create cluster --name $C --config cluster.yaml 2>&1 | clean; kubectl wait --for=condition=Ready node --all --timeout=180s
  for n in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; [ $n = 200 ] && { echo "no cluster"; exit 1; }; sleep .3; done
  kind load docker-image dfz-d41c-shop:1.3 dfz-d41c-prices:1.0 --name $C 2>&1 | clean; name; }
stamp() { python3 -uc 'import sys,time
t=time.time()
for l in sys.stdin: print(f"{time.time()-t:6.2f} s  {l}",end="",flush=True)'; }
