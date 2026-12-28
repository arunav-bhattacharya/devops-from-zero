#!/bin/bash
# The time of a call with no mesh, with Linkerd and with Istio (sidecars), in turns, on one cluster. It waits up to 15 minutes for a calm computer.
export PORT=${PORT:-20605} C=dfz-d60-f-rowboat; . "$(dirname "$0")/lib.sh"; exec > "$HERE/time${RUN:-}.log" 2>&1; export CURL_HOME=$HOME; printf 'silent\nshow-error\n' > "$HOME/.curlrc"
load() { echo "[load of this Mac: $(sysctl -n vm.loadavg), processors: $(sysctl -n hw.ncpu), $(sysctl -n machdep.cpu.brand_string)]"; }
up >/dev/null; kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml >/dev/null; linkerd install --crds | kubectl apply -f - >/dev/null; linkerd install --values linkerd-values.yaml | kubectl apply -f - >/dev/null; linkerd check >/dev/null 2>&1; istioctl install --set profile=minimal -y >/dev/null 2>&1
for n in bare rowboat envoy; do kubectl create namespace $n; done; kubectl annotate namespace rowboat linkerd.io/inject=enabled; kubectl label namespace envoy istio-injection=enabled; kubectl config set-context --current --namespace rowboat
sed 's/, nodePort: 30600//; s/type: NodePort/type: ClusterIP/' rowboat.yaml > inside.yaml; kubectl apply -f rowboat.yaml >/dev/null; for n in bare envoy; do kubectl apply -n $n -f inside.yaml >/dev/null; done
for n in bare rowboat envoy; do for d in app boats booking; do kubectl rollout status -n $n deploy/$d --timeout=300s >/dev/null; done; done; kubectl get pods -A | grep -E 'bare|rowboat|envoy' | grep -v kube-system | clean
say 'linkerd uninstall | tail -3'; say 'linkerd identity -l app=boats' | grep -E 'Issuer|Not|Subject:'; say 'linkerd diagnostics proxy-metrics deploy/boats | grep ^control_identity_cert_expiration'; date +%s
M() { say "kubectl exec -i -n $1 deploy/app -c web -- python - http://boats/free 2000 < measure.py" | tail -1 | sed "s/^/$2: /"; }
for i in $(seq 90); do [ "$(sysctl -n vm.loadavg | awk '{print int($2)}')" -lt ${CALM:-40} ] && break; sleep 10; done
for i in $(seq ${ROUNDS:-5}); do load; M bare "no mesh"; M rowboat "Linkerd"; M envoy "Istio  "; done; load
docker exec $C-control-plane crictl stats -o json | python3 "$HERE/mem.py" | sort; echo '$ docker exec rowboat-control-plane crictl stats'; docker exec $C-control-plane crictl stats | grep -E 'NAME|web|proxy' | clean; for n in web linkerd-proxy; do :; done
echo end
