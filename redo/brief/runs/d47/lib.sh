# Shared by the scripts of d47: a cluster with one node, a Git server beside it, names of their own, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/clinic-booking; P=${P:-dfz-d47}; PORT=${PORT:-20470}; W=$(mktemp -d); export HOME=$W/home KUBECONFIG=$W/kube KIND_EXPERIMENTAL_DOCKER_NETWORK=$P-net; mkdir -p $HOME
C=$P-clinic; I=$P-clinic; G=$P-clinic-git; ARGO=v3.6.7
git config --global user.name Grace; git config --global user.email grace@clinic.example; git config --global init.defaultBranch main
clean() { sed -E -e "s/$P-//g" -e "s/localhost:$PORT/localhost:8047/g" -e "s#(/private)?$HOME#~#g" -e "s#(/private)?$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
gone() { pkill -P $$ kubectl 2>/dev/null; command kind delete cluster --name $C -q; command docker rm -fv $G >/dev/null 2>&1; command docker rmi -f $I:1.2 $I:1.3 $G:1 >/dev/null 2>&1; command docker network rm $P-net >/dev/null 2>&1; command docker image prune -f --filter label=dfz=d47 >/dev/null; rm -rf $W; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'{time.time()-$1:.1f} s')"; }
images() { for v in 1.2 1.3; do docker build -q --label dfz=d47 --build-arg VERSION=$v -t $I:$v $LAB; done; docker build -q --label dfz=d47 -t $G:1 $LAB/git-server; }
name() { for v in 1.2 1.3; do docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I:$v docker.io/library/clinic:$v >/dev/null; done; }
up() { trap gone EXIT; images; docker network create $P-net >/dev/null; kind create cluster --name $C --wait 90s 2>&1 | clean; [ ${PIPESTATUS[0]} = 0 ] || { kind delete cluster --name $C -q; kind create cluster --name $C --wait 180s 2>&1 | clean; [ ${PIPESTATUS[0]} = 0 ] || { echo "no cluster, so stop here"; exit 1; }; }; kind load docker-image $I:1.2 $I:1.3 --name $C 2>&1 | clean; name; }
gitserver() { docker run -d --name $G --network $P-net --network-alias clinic-git -p $PORT:8000 "$@" $G:1 | cut -c1-12; until curl -sf localhost:$PORT/booking.git/info/refs?service=git-upload-pack >/dev/null; do sleep .2; done; }
argo() { kubectl create namespace argocd; t=$(now); kubectl apply -n argocd --server-side -f https://raw.githubusercontent.com/argoproj/argo-cd/$ARGO/manifests/install.yaml | tail -3; echo "applied after $(since $t)"; kubectl -n argocd wait deployment --all --for=condition=Available --timeout=600s; kubectl -n argocd rollout status statefulset/argocd-application-controller --timeout=300s; echo "Argo CD is ready after $(since $t)"; }
ready() { kubectl -n clinic rollout status deployment/${1:-clinic} --timeout=120s | tail -1; until [ -z "$(kubectl -n clinic get pods -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ]; do sleep .5; done; sleep 4; }
book() { say kubectl -n clinic exec deployment/clinic -- python book.py; }
app() { say kubectl -n argocd get application clinic; }
