# Shared by the scripts of d82: a copy of the lab with names of its own; the logs show the names of the lesson.
R=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$R/../../../.." && pwd); T=$(mktemp -d)
export DOCKER_HOST=${DOCKER_HOST:-$(docker context inspect --format "{{.Endpoints.docker.Host}}")} DOCKER_CONFIG=${DOCKER_CONFIG:-$HOME/.docker} HOME=$T/home KUBECONFIG=$T/kube; mkdir -p "$HOME"
C=dfz-d82$V; export CLUSTER=$C IMAGE=$C-shop:1.0; W=$C-worker
clean() { sed -l -E -e "s/$C-shop/bookshop-recipes/g" -e "s/$C/recipes/g" -e "s#$T#<this folder>#g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; local c=${PIPESTATUS[0]}; [ $c = 0 ] || echo "[exit $c]"; }
CLOUD=
gone() { [ -n "$CLOUD" ] && kill $CLOUD 2>/dev/null; kind delete cluster --name $C -q; docker rmi -f $IMAGE >/dev/null 2>&1; rm -rf "$T"; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'[{time.time()-$1:.1f} s]')"; }
up() { trap gone EXIT; cp -R $ROOT/labs/bookshop-recipes $T/lab; cd $T/lab; sed -i.x "s/bookshop-recipes:1.0/$C-shop:1.0/" *.yaml; rm -f *.x
  echo "$(sysctl -n hw.ncpu) cores; Docker: $(docker info --format '{{.NCPU}} processors, {{.MemTotal}} bytes')"; date -u; uptime
  local t=$(now); bash start.sh 2>&1 | clean; since $t; }
cloud() { python3 -u cloud.py > cloud.log 2>&1 & CLOUD=$!; }
cloudlog() { echo "--- cloud.log"; clean < cloud.log; echo "---"; }
off() { kill $CLOUD 2>/dev/null; wait $CLOUD 2>/dev/null; CLOUD=; }
where() { kubectl get pods -A -o wide --no-headers | grep -v kube-system | grep -v local-path | awk '{print $2, $3, $4, $(NF-2)}' | clean; }
settle() { for _ in $(seq 180); do [ "$(kubectl get deployment $1 -o jsonpath='{.status.readyReplicas}')" = "$2" ] && [ "$(kubectl get pods -l app=$1 --no-headers | wc -l)" -eq "$2" ] && return; sleep 1; done; echo "NOT SETTLED $1"; }
machines() { kubectl get nodes --no-headers | clean | awk '{print $1, $2}' | tr '\n' ' '; echo; }
count() { for _ in $(seq $2); do [ "$(kubectl get nodes --no-headers | grep -c worker)" = $1 ] && return; sleep 2; done; echo "NOT $1 machines"; }
