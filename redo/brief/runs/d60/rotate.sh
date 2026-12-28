#!/bin/bash
# The task of the page: a new anchor with no pause. Somebody rents a boat all the time, and each answer is counted.
export PORT=${PORT:-20603} C=dfz-d60-d-rowboat; . "$(dirname "$0")/lib.sh"; exec > "$HERE/rotate${RUN:-}.log" 2>&1; export CURL_HOME=$HOME; printf 'silent\nshow-error\n' > "$HOME/.curlrc"
up >/dev/null; kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml >/dev/null; linkerd install --crds | kubectl apply -f - >/dev/null
say './certificates.sh certs "2 days"'; linkerd install --values linkerd-values.yaml --identity-trust-anchors-file certs/ca.crt --identity-issuer-certificate-file certs/issuer.crt --identity-issuer-key-file certs/issuer.key | kubectl apply -f - >/dev/null; linkerd check >/dev/null 2>&1
kubectl create namespace rowboat; kubectl annotate namespace rowboat linkerd.io/inject=enabled; kubectl config set-context --current --namespace rowboat; kubectl apply -f rowboat.yaml; W3() { for d in app boats booking; do kubectl rollout status deploy/$d --timeout=200s >/dev/null; done; settle; }; W3; W3
# two copies of each program, so that a restart itself makes no pause
kubectl scale deploy --all --replicas=2; W3
( while sleep .5; do curl -m 10 -w ' %{http_code}\n' localhost:$PORT/rent | tail -1; done > "$W/rents" 2>&1 ) & sleep 5
state() { echo "[$(now)] answers since the last line: $(sort "$W/rents" | sed 's/.* //' | uniq -c | tr -s ' \n' ' ')"; : > "$W/rents"; }
U() { say "linkerd upgrade $1 | kubectl apply -f -" | tail -1; for d in linkerd-identity linkerd-destination linkerd-proxy-injector; do kubectl rollout status -n linkerd deploy/$d --timeout=200s >/dev/null; done; }
R() { say 'kubectl rollout restart deployment'; W3; sleep 5; state; }
state; say './certificates.sh new "1 year"'; say 'cat certs/ca.crt new/ca.crt > both.crt'
U '--identity-trust-anchors-file both.crt'; state; R
U '--identity-trust-anchors-file both.crt --identity-issuer-certificate-file new/issuer.crt --identity-issuer-key-file new/issuer.key'; state; R
U '--identity-trust-anchors-file new/ca.crt'; state; R
say 'linkerd check --proxy' | grep -A2 -E 'anchor|CA|Status'; say 'linkerd identity -l app=boats' | grep -E 'Not After'
echo "## the short way: change all at once"; say './certificates.sh other "1 year"'; U '--force --identity-trust-anchors-file other/ca.crt --identity-issuer-certificate-file other/issuer.crt --identity-issuer-key-file other/issuer.key'; sleep 10; state; R; sleep 10; state
echo end
