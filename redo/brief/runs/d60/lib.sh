# Shared by the scripts of d60: a cluster with one node, its own name, port and kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/rowboat; W=$(mktemp -d); mkdir "$W/home" "$W/rowboat"
KEEP=${DOCKER_CONFIG:-$HOME/.docker}; export HOME=$W/home DOCKER_CONFIG=$KEEP KUBECONFIG=$W/kube; C=${C:-dfz-d60-rowboat}; PORT=${PORT:-20600}
clean() { sed -E -e 's/dfz-d60-([b-f]-)?//g' -e "s#(/private)?$W/rowboat#<this folder>#g" -e "s#(/private)?$W#<temp>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z0-9]*#~#g' -e "s/$PORT/8600/g"; }
say() { echo "\$ $1" | clean; bash -c "$(echo "$1" | sed -E -e "s/--name rowboat/--name $C/" -e "s/localhost:8600/localhost:$PORT/g")" 2>&1 | clean; c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
gone() { kill $(jobs -p) 2>/dev/null; kind delete cluster --name $C -q; rm -rf "$W"; }
up() { trap gone EXIT; cp "$LAB"/* "$W/rowboat/" 2>/dev/null; cd "$W/rowboat"; sed -i.bak "s/8600/$PORT/" cluster.yaml
  say 'kind create cluster --name rowboat --config cluster.yaml --wait 90s'; for _ in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .3; done; }
settle() { until [ -z "$(kubectl get pods -A -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ]; do sleep 1; done; }
now() { date -u +%H:%M:%S; }
