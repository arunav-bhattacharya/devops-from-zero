# Shared by the scripts of d48: names of their own, ports 20480 and 20481, a HOME of its own, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-promote; W=$(mktemp -d)
export PREFIX=${PREFIX:-dfz-d48-} REGISTRY_PORT=${REGISTRY_PORT:-20480} GIT_PORT=${GIT_PORT:-20481} NETWORK=${PREFIX}net HOME=$W/home KUBECONFIG=$W/kube; mkdir -p $HOME $W/bin; cd $W
git config --global user.name Grace; git config --global user.email grace@bookshop.example; git config --global init.defaultBranch main; git config --global advice.detachedHead false
REAL=$(command -v docker)
# the reader pushes to localhost:5001; on this computer the registry has a different port
cat > $W/bin/docker <<D
#!/bin/bash
a=(); for x in "\$@"; do case "\$x" in localhost:5001/*) x=localhost:$REGISTRY_PORT/\${x#localhost:5001/};; esac; a+=("\$x"); done
[ "\$1" = build ] && a+=(--label dfz=d48)
exec $REAL "\${a[@]}"
D
chmod +x $W/bin/docker; export PATH=$W/bin:$PATH
clean() { sed -E -e 's/(MacBook|macbook)[^ >]*/computer/g' -e "s/$PREFIX//g" -e "s/localhost:$REGISTRY_PORT/localhost:5001/g" -e "s/localhost:$GIT_PORT/localhost:8048/g" -e "s#(/private)?$HOME#~#g" -e "s#(/private)?$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'{time.time()-$1:.1f} s')"; }
gone() { bash $LAB/stop.sh >/dev/null 2>&1; $REAL network rm $NETWORK >/dev/null 2>&1; $REAL rmi -f $($REAL images -q --filter label=dfz=d48) ${PREFIX}bookshop-git:1 >/dev/null 2>&1; $REAL image prune -f --filter label=dfz=d48 >/dev/null 2>&1; rm -rf $W; }
up() { trap gone EXIT; $REAL network create $NETWORK >/dev/null; bash $LAB/start.sh 2>&1 | clean; [ ${PIPESTATUS[0]} = 0 ] || { bash $LAB/stop.sh >/dev/null 2>&1; sleep 20; bash $LAB/start.sh 2>&1 | clean; [ ${PIPESTATUS[0]} = 0 ] || { echo "no cluster, so stop here"; exit 1; }; }; }
argo() { t=$(now); kubectl create namespace argocd; kubectl apply -n argocd --server-side -f https://raw.githubusercontent.com/argoproj/argo-cd/v3.6.7/manifests/install.yaml | tail -2; kubectl -n argocd wait deployment --all --for=condition=Available --timeout=900s; kubectl -n argocd rollout status statefulset/argocd-application-controller --timeout=300s; echo "Argo CD is ready after $(since $t)"; kubectl config set-context --current --namespace=argocd >/dev/null; argocd login --core; }
