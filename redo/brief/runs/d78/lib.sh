# Shared by the scripts of d78: a copy of the lab with names and a port of its own; the logs show the names of the lesson. A script sets V for a cluster of its own.
R=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$R/../../../.." && pwd); T=$(mktemp -d); export HOME=$T/home KUBECONFIG=$T/kube; mkdir -p $HOME; C=dfz-d78$V; I=dfz-d78$V-orders:1.0; PORT=${PORT:-20780}
clean() { sed -E -e "s/dfz-d78$V-orders/tabletop-orders/g" -e "s/$C/tabletop/g" -e "s#$T#<this folder>#g" -e "s/:$PORT/:8078/g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; local c=${PIPESTATUS[0]}; [ $c = 0 ] || echo "[exit $c]"; }
gone() { kind delete cluster --name $C -q; docker rmi -f $I >/dev/null 2>&1; docker image prune -f --filter label=dfz=d78$V >/dev/null; rm -rf "$T"; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'[{time.time()-$1:.1f} s]')"; }
where() { say kubectl get pods -l app=orders -o wide | awk '{print}' ; }
short() { kubectl get pods -l app=orders -o custom-columns=NAME:.metadata.name,READY:.status.containerStatuses[0].ready,START:.status.startTime,NODE:.spec.nodeName --no-headers | clean; }
quiet() { for _ in $(seq 120); do kubectl rollout status deployment/orders --timeout=5s >/dev/null 2>&1 && [ -z "$(kubectl get pods -l app=orders -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ] && return; sleep 1; done; echo "NOT QUIET"; }
guests() { python3 $T/lab/guests.py $1; }
W=$C-worker
open() { kubectl uncordon $1 >/dev/null; }
# both copies on the machine $1
both() { for n in $W ${W}2 ${W}3; do [ $n = $1 ] && kubectl uncordon $n >/dev/null || kubectl cordon $n >/dev/null 2>&1; done; kubectl rollout restart deployment/orders >/dev/null; quiet; for n in $W ${W}2; do kubectl uncordon $n >/dev/null 2>&1; done; sleep 3; short; }
# The second Mac also has other clusters. Their disk work slows etcd, and then the scheduler stops for some seconds. So the tests keep the data of etcd in the memory (/tmp of a kind node). The file of the reader does not have this.
quick() { cat >> cluster.yaml <<'Q'
kubeadmConfigPatches:
  - |
    kind: ClusterConfiguration
    etcd:
      local:
        dataDir: /tmp/etcd
Q
}
up() { trap gone EXIT; cp -R $ROOT/labs/tabletop $T/lab; cd $T/lab; sed -i.x "s/name: tabletop/name: $C/; s/8078/$PORT/" cluster.yaml guests.py; sed -i.x "s/tabletop-orders/dfz-d78$V-orders/" *.yaml */*.yaml; rm -f *.x */*.x; quick
  echo "$(sysctl -n hw.ncpu) cores; Docker: $(docker info --format '{{.NCPU}} processors, {{.MemTotal}} bytes')"; date -u; uptime
  docker build -q --label dfz=d78$V -t $I . >/dev/null; local t=$(now); kind create cluster --config cluster.yaml --wait 90s 2>&1 | clean; since $t; kubectl wait --for=condition=Ready node --all --timeout=180s | clean
  kind load docker-image $I --name $C 2>&1 | clean; kubectl cordon ${W}3 | clean; for _ in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .3; done; }
