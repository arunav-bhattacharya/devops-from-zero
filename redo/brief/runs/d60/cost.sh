#!/bin/bash
# The cost of a call with 0, 1 and 2 proxies, the memory of a proxy, one route in two meshes, and the way out of the mesh.
#   redo/tools/m2.sh d60 lab redo/brief/runs/d60/cost.sh      (writes cost.log)
export PORT=${PORT:-20601} C=dfz-d60-c-rowboat; . "$(dirname "$0")/lib.sh"; export CURL_HOME=$HOME; printf 'silent\nshow-error\n' > "$HOME/.curlrc"; exec > "$HERE/cost${RUN:-}.log" 2>&1
GW=https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml
load() { echo "[load of this Mac: $(sysctl -n vm.loadavg), processors: $(sysctl -n hw.ncpu), $(sysctl -n machdep.cpu.brand_string)]"; }; load; up
M() { say "kubectl exec -i -n $1 deploy/app -c web -- python - $2 2000 < measure.py"; }
mem() { echo "-- memory (working set) $1"; docker exec $C-control-plane crictl stats -o json | python3 "$HERE/mem.py" | sort; }
wait_all() { for n in "$@"; do kubectl rollout status deploy -n $n --timeout=180s >/dev/null; done; settle; sleep 5; }
say "kubectl apply -f $GW" | tail -1; say 'linkerd install --crds | kubectl apply -f -' | tail -1; say 'linkerd install --values linkerd-values.yaml | kubectl apply -f -' | tail -1; say 'linkerd check' | tail -30
kubectl get cm -n linkerd linkerd-identity-trust-roots -o jsonpath='{.data.ca-bundle\.crt}' | openssl x509 -noout -dates; for s in linkerd-proxy-injector linkerd-policy-validator linkerd-sp-validator; do echo $s; kubectl get secret -n linkerd $s-k8s-tls -o jsonpath='{.data.tls\.crt}' | base64 -d | openssl x509 -noout -enddate; done
kubectl create namespace bare; kubectl create namespace rowboat; kubectl annotate namespace rowboat linkerd.io/inject=enabled; kubectl config set-context --current --namespace rowboat >/dev/null
sed 's/, nodePort: 30600//; s/type: NodePort/type: ClusterIP/' rowboat.yaml > bare.yaml; kubectl apply -n bare -f bare.yaml >/dev/null; say 'kubectl apply -f rowboat.yaml'; wait_all bare rowboat; say 'kubectl get pods'; say 'curl localhost:8600/rent'
mem "idle, before any test"; sleep 20
for i in 1 2 3; do echo "## round $i"; load; M bare http://boats/free; M rowboat http://boats.bare/free; M rowboat http://boats/free; done
mem "after the test"; say 'linkerd diagnostics proxy-metrics deploy/app | grep -E "process_resident_memory_bytes|^# HELP process_res"'
echo "## the route in Linkerd"; say 'kubectl apply -f boats-v2.yaml'; wait_all rowboat; say 'kubectl apply -f httproute-canary.yaml'; sleep 5
for i in 1 2 3; do say 'for i in $(seq 100); do curl -s localhost:8600/rent; done | sort | uniq -c'; done
say "kubectl get httproute boats-canary -o jsonpath='{range .status.parents[*]}{.controllerName}{\" \"}{.conditions[*].type}{\"\\n\"}{end}'"
echo "## the mesh goes out"; say 'kubectl annotate namespace rowboat linkerd.io/inject-'; say 'kubectl rollout restart deploy'; wait_all rowboat; say 'kubectl get pods'
say 'for i in $(seq 100); do curl -s localhost:8600/rent; done | sort | uniq -c'; say 'linkerd uninstall | kubectl delete -f -' | tail -3; say 'curl localhost:8600/rent'
B="kubectl exec deploy/booking -c web -- python -c \"from urllib.request import urlopen; print(urlopen('http://boats/free', timeout=3).read())\""
say "$B" | tail -2; say 'kubectl apply -f networkpolicy.yaml'; sleep 5; say 'curl localhost:8600/rent'; say "$B" | tail -2; say 'kubectl get pods'
echo "## the same route in Istio"; kubectl delete networkpolicy only-the-app; say 'istioctl install --set profile=minimal -y'; istioctl version; kubectl label namespace rowboat istio-injection=enabled; kubectl rollout restart deploy; wait_all rowboat; say 'kubectl get pods'
for i in 1 2 3; do say 'for i in $(seq 100); do curl -s localhost:8600/rent; done | sort | uniq -c'; done
say "kubectl get httproute boats-canary -o jsonpath='{range .status.parents[*]}{.controllerName}{\" \"}{.conditions[*].type}{\"\\n\"}{end}'"
kubectl delete -f httproute-canary.yaml; sleep 5; mem "Istio"
for i in 1 2 3; do echo "## round $i"; load; M bare http://boats/free; M rowboat http://boats/free; done
echo "## the network policy together with a mesh (Istio)"; kubectl apply -f networkpolicy.yaml; sleep 5; say 'curl localhost:8600/rent'
echo end
