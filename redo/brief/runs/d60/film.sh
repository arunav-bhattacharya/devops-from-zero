#!/bin/bash
# The film, in the order of the story.     RUN=2 redo/tools/m2.sh d60 lab ... does not pass variables, so: m2.sh d60 run env RUN=2 bash redo/brief/runs/d60/film.sh
export PORT=${PORT:-20602} C=dfz-d60-b-rowboat; . "$(dirname "$0")/lib.sh"; exec > "$HERE/film${RUN:-}.log" 2>&1; export CURL_HOME=$HOME; printf 'silent\nshow-error\n' > "$HOME/.curlrc"
load() { echo "[load of this Mac: $(sysctl -n vm.loadavg), processors: $(sysctl -n hw.ncpu)]"; }
up >/dev/null; kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml >/dev/null; linkerd install --crds | kubectl apply -f - >/dev/null
./certificates.sh certs "${END:-7} minutes"; STOP=$(( $(date +%s) + ${END:-7}*60 ))
linkerd install --values linkerd-values.yaml --identity-trust-anchors-file certs/ca.crt --identity-issuer-certificate-file certs/issuer.crt --identity-issuer-key-file certs/issuer.key | kubectl apply -f - >/dev/null; linkerd check >/dev/null 2>&1
kubectl create namespace rowboat; kubectl annotate namespace rowboat linkerd.io/inject=enabled; kubectl config set-context --current --namespace rowboat; kubectl apply -f rowboat.yaml; for d in app boats booking; do kubectl rollout status deploy/$d --timeout=200s >/dev/null; done
echo; echo "## before"; say 'curl localhost:8600/rent'; say 'linkerd check' | grep -A4 '60 days'
while [ $(date +%s) -lt $((STOP+90)) ]; do sleep 1; done
echo; echo "## 1. the root ended"; date -u
say 'kubectl get pods'; say 'curl localhost:8600/rent'; say 'kubectl logs deploy/app -c web --tail=1'; say 'linkerd check'; say 'kubectl logs deploy/app -c linkerd-proxy' | grep -m1 'certificate expired'
say 'linkerd identity deploy/boats'; say 'linkerd identity -l app=boats' | grep -E 'Issuer|Not|Subject:'
echo; echo "## 2. a new Pod"; say 'kubectl rollout restart deployment/boats'; sleep 20; say 'kubectl get pods'
echo; echo "## 3. the repair"; R=$(date +%s); say './certificates.sh new "1 year"'; say 'openssl x509 -noout -enddate -in new/ca.crt'
say 'linkerd upgrade --identity-trust-anchors-file new/ca.crt --identity-issuer-certificate-file new/issuer.crt --identity-issuer-key-file new/issuer.key | kubectl apply -f -'
say 'linkerd upgrade --force --identity-trust-anchors-file new/ca.crt --identity-issuer-certificate-file new/issuer.crt --identity-issuer-key-file new/issuer.key | kubectl apply -f -' | tail -3
say 'linkerd check --wait 3m' | grep -A3 -E 'anchor|Status'
say 'curl localhost:8600/rent'; say 'kubectl rollout restart deployment'; for d in app boats booking; do kubectl rollout status deploy/$d --timeout=200s; done; echo "[$(($(date +%s)-R)) s for the repair]"; settle
say 'curl localhost:8600/rent'; say 'kubectl get pods'; say 'linkerd check --proxy' | grep -A2 -E '^linkerd-identity|anchor|CA|Status'; say 'linkerd identity -l app=boats' | grep -E 'Issuer|Not|Subject:'
echo; echo "## 4. one route"; say 'kubectl apply -f boats-v2.yaml'; kubectl rollout status deploy/boats-v2 >/dev/null; say 'kubectl apply -f httproute-canary.yaml'; sleep 5
for i in 1 2 3; do say 'for i in $(seq 100); do curl localhost:8600/rent; done | sort | uniq -c'; done; say 'kubectl delete -f httproute-canary.yaml -f boats-v2.yaml'
echo; echo "## 5. the cost of a call"; load; kubectl create namespace bare >/dev/null; sed 's/, nodePort: 30600//; s/type: NodePort/type: ClusterIP/' rowboat.yaml > bare.yaml; kubectl apply -n bare -f bare.yaml >/dev/null; for d in app boats booking; do kubectl rollout status -n bare deploy/$d >/dev/null; done; sleep 10
for i in 1 2 3; do echo "# no proxy"; say 'kubectl exec -i -n bare deploy/app -- python - http://boats/free 2000 < measure.py'; echo "# two proxies"; say 'kubectl exec -i deploy/app -c web -- python - http://boats/free 2000 < measure.py'; done; load
say 'for d in app boats booking; do linkerd diagnostics proxy-metrics deploy/$d | grep ^process_resident_memory_bytes; done'; docker exec $C-control-plane crictl stats -o json | python3 "$HERE/mem.py" | sort
echo; echo "## 6. the mesh goes out"; say 'kubectl annotate namespace rowboat linkerd.io/inject-'; say 'kubectl rollout restart deployment'; for d in app boats booking; do kubectl rollout status deploy/$d >/dev/null; done; settle; say 'kubectl get pods'; say 'curl localhost:8600/rent'
say 'linkerd uninstall | kubectl delete -f -' | tail -2; say 'curl localhost:8600/rent'
A="kubectl exec deploy/booking -- python -c \"from urllib.request import urlopen; print(urlopen('http://boats/free', timeout=3).read().decode())\""
say "$A"; say 'kubectl apply -f networkpolicy.yaml'; sleep 5; say 'curl localhost:8600/rent'; say "$A" | tail -1
echo end
