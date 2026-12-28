# Shared by the scripts of d43: a cluster with one node, its own name and kubeconfig, and the names of the lesson in the log.
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); ROOT=$(cd "$HERE/../../../.." && pwd); LAB=$ROOT/labs/bookshop-shop; W=$(mktemp -d); export KUBECONFIG=$W/kube; C=dfz-d43$V-bookshop; I=dfz-d43$V-shop:1.5
clean() { sed -e 's/dfz-d43[a-z]*-shop/bookshop/g' -e 's/dfz-d43[a-z]*-//g' -e "s#$W#<this folder>#g" -e "s#$ROOT/##g" -e 's#/Users/[a-z]*#~#g'; }
say() { echo "\$ $*" | clean; "$@" 2>&1 | clean; echo "[exit ${PIPESTATUS[0]}]"; }
gone() { pkill -P $$ bash 2>/dev/null; pkill -P $$ kubectl 2>/dev/null; command kind delete cluster --name $C -q; command docker rmi -f $I >/dev/null 2>&1; command docker image prune -f --filter label=dfz=d43$V >/dev/null; rm -rf $W $W.bin; }
name() { command docker exec $C-control-plane ctr -n k8s.io images tag docker.io/library/$I docker.io/library/bookshop:1.5 >/dev/null; }
up() { trap gone EXIT; cp $LAB/* $W/; cd $W; docker build -q --label dfz=d43$V -f Dockerfile.health -t $I .
  kind create cluster --name $C --wait 90s 2>&1 | clean; kubectl wait --for=condition=Ready node --all --timeout=180s
  for _ in $(seq 200); do kubectl get serviceaccount default >/dev/null 2>&1 && break; sleep .3; done
  kind load docker-image $I --name $C 2>&1 | clean; name; }
now() { python3 -c 'import time; print(time.time())'; }
since() { python3 -c "import time; print(f'{time.time()-$1:.1f} s')"; }
each() { for p in $(kubectl get pods -l app=bookshop -o jsonpath='{.items[*].metadata.name}'); do say kubectl exec $p -- printenv DELIVERY_PRICE; done; }
ready() { kubectl rollout status deployment/${1:-bookshop} ${2:+-n $2} --timeout=240s | tail -1; until [ -z "$(kubectl get pods ${2:+-n $2} -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ]; do sleep 1; done; }
metrics() { kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/download/v0.9.2/components.yaml | tail -1
  kubectl patch deployment metrics-server -n kube-system --type=json -p '[{"op":"add","path":"/spec/template/spec/containers/0/args/-","value":"--kubelet-insecure-tls"}]'
  kubectl rollout status deployment/metrics-server -n kube-system --timeout=240s | tail -1; }
watch_pods() { local t0=$(now); while :; do echo "$(since $t0) $(kubectl get pods -l app=bookshop --no-headers 2>/dev/null | awk '{printf "%s %s %s r%s | ", substr($1,length($1)-4), $2, $3, $4}')"; sleep 1; done; }
P="-l app=bookshop"
names() { kubectl get pods $P -o jsonpath='{range .items[*]}{.metadata.name}{"\n"}{end}'; }
mem() { for p in $(names); do echo "$p now $(( $(kubectl exec $p -- cat /sys/fs/cgroup/memory.current 2>/dev/null || echo 0) / 1048576 )) MiB, most $(( $(kubectl exec $p -- cat /sys/fs/cgroup/memory.peak 2>/dev/null || echo 0) / 1048576 )) MiB"; done; }
fresh() { kubectl delete hpa bookshop --ignore-not-found >/dev/null; kubectl delete deployment bookshop --ignore-not-found >/dev/null; until [ -z "$(names)" ]; do sleep 1; done; kubectl apply -f $1; ready; }
begin() { metrics; say kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f crowd.yaml; ready basket; kubectl wait --for=condition=Ready pod/crowd --timeout=60s; }
# the exact moment when each container stopped, from containerd: name of the Pod, exit code, reason, time
stops() { command docker exec $C-control-plane sh -c 'for c in $(crictl ps -a --name shop -q); do crictl inspect $c; done' | python3 -c '
import json, sys
t, d, out = sys.stdin.read(), json.JSONDecoder(), []
while t.strip():
    o, n = d.raw_decode(t.lstrip()); t = t.lstrip()[n:]; s = o["status"]
    if s["state"] == "CONTAINER_EXITED": out.append((s["finishedAt"], s["labels"]["io.kubernetes.pod.name"], s["exitCode"], s["reason"], s["metadata"].get("attempt", 0)))
for x in sorted(out): print("stopped", x[0][11:23], x[1], "exit", x[2], x[3], "start number", x[4] + 1)'; }
