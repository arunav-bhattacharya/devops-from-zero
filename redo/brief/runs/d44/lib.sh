# Shared by the scripts of d44: a cluster with one node, its own kubeconfig and home, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-shop; W=$(mktemp -d); export KUBECONFIG=$W/kube; X=dfz-d44$V; C=$X-bookshop; DOOR=$((20440 + ${N:-0}))
docker info >/dev/null 2>&1 || { echo 'NO DOCKER HERE'; exit 3; }
export DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')} DOCKER_CONFIG=${DOCKER_CONFIG:-$HOME/.docker}
export HOME=$W.home; mkdir -p $HOME; PATH=$PATH:/usr/bin
clean() { sed -e "s/$X-shop/bookshop/g" -e "s/$X-//g" -e "s#$DOOR#8443#g" -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
sh_() { echo "\$ $1" | clean; bash -c "$1" 2>&1 | clean; }
IMG="$X-shop:1.5 $X-invoices:1.0 $X-invoices:1.1"
gone() { cd $ROOT; pkill -P $$ 2>/dev/null; command kind delete cluster --name $C -q; docker rm -f $X-old $X-client >/dev/null 2>&1; docker network rm $X-net >/dev/null 2>&1; docker rmi -f $IMG >/dev/null 2>&1; docker image prune -f --filter label=dfz=d44$V >/dev/null; rm -rf $W $W.home $W.bin; }
images() { docker build -q --label dfz=d44$V -f Dockerfile.health -t $X-shop:1.5 .; for v in 1.0 1.1; do docker build -q --label dfz=d44$V -f Dockerfile.invoices --build-arg VERSION=$v -t $X-invoices:$v .; done; }
load() { kind load docker-image $IMG --name $C 2>&1 | clean; docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$X-shop:1.5 docker.io/library/bookshop:1.5; for v in 1.0 1.1; do docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$X-invoices:$v docker.io/library/invoices:$v; done; }
up() { trap gone EXIT; cp -R $LAB/. $W/; cd $W; sed -i '' "s/8443/$DOOR/" door.txt; images; kind create cluster --name $C --wait 120s 2>&1 | clean
  for _ in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .3; done; kubectl get nodes >/dev/null || { echo 'NO CLUSTER'; exit 4; }; load; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'{time.time()-$1:.1f} s')"; }
ready() { for d in "$@"; do kubectl rollout status deployment/$d --timeout=240s | tail -1; done; }
calm() { for _ in $(seq 60); do [ -z "$(kubectl get pods -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ] && return; sleep 1; done; }
forward() { (while :; do kubectl port-forward -n envoy-gateway-system service/bookshop-door $DOOR:443 >/dev/null 2>&1; sleep .3; done) & for _ in $(seq 60); do curl -sk -o /dev/null https://localhost:$DOOR/ --connect-to ::localhost:$DOOR; [ $? != 7 ] && return; sleep .5; done; }
U=https://invoices.bookshop.example
