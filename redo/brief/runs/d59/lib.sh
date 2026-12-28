# Shared by the scripts of d59: a cluster with one node, its own name and kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/wheelhouse-mesh; W=$(mktemp -d); export KUBECONFIG=$W/kube; C=dfz-d59-wheelhouse
clean() { sed -E -e 's/dfz-d59-//g' -e "s#(/private)?$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $1" | clean; bash -c "$(echo "$1" | sed -E 's/--name wheelhouse/--name dfz-d59-wheelhouse/')" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
gone() { pkill -P $$ 2>/dev/null; command kind delete cluster --name $C -q; rm -rf "$W"; }
up() { trap gone EXIT; cp "$LAB"/* "$W/"; cd "$W"; sed -i.bak 's/container:wheelhouse/container:dfz-d59-wheelhouse/' listen.sh
  say 'kind create cluster --name wheelhouse --wait 90s'; kubectl wait --for=condition=Ready node --all --timeout=180s
  for _ in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .3; done }      # the cluster pulls its images itself: kind load of a pulled image fails on a new Docker
stop_if_full() { free=$(docker run --rm nginx:1.28 df -m / | awk 'NR==2{print $4}'); echo "free: $free MB"; [ "$free" -gt 3000 ] || { echo "too little space"; exit 1; }; }
call() { echo "kubectl exec ${2:+$2 }deploy/$1 -- curl -sS -w '\\n%{http_code}\\n' -d 'customer=edith&euros=480' ${3:-payments}/charge"; }
settle() { until [ -z "$(kubectl get pods -A -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ]; do sleep 1; done; }
N="kubectl exec deploy/checkout -- sh -c 'for i in \$(seq 100); do curl -s payments/version; echo; done' | sort | uniq -c"
report() { echo "kubectl exec -n office deploy/report -- curl -sS -w '\\n%{http_code}\\n' payments.shop/version"; }
