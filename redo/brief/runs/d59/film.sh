#!/bin/bash
# The film, in the order of the story.   python3 redo/tools/turn.py kube 2 -- bash redo/brief/runs/d59/film.sh > film.log
. "$(dirname "$0")/lib.sh"; stop_if_full; up
echo; echo "## 1. nobody asks"
say 'kubectl apply -f shop.yaml'; say 'kubectl config set-context --current --namespace shop'
kubectl rollout status deploy --timeout=120s >/dev/null; sleep 6; say 'kubectl get pods'
say "$(call newsletter)"; say 'kubectl logs deploy/payments'
echo; echo "## 2. open text on the node"
bash listen.sh 8 > l1.txt 2>&1 & sleep 4; say "$(call checkout)"; sleep 5; echo '$ ./listen.sh'; cat l1.txt
echo; echo "## 3. install"
time say 'istioctl install --set profile=minimal -y'; say 'kubectl get pods -n istio-system'
say 'kubectl label namespace shop istio-injection=enabled'; sleep 3; say 'kubectl get pods'
say 'kubectl rollout restart deployment'; kubectl rollout status deploy --timeout=180s >/dev/null; settle; say 'kubectl get pods'
say 'istioctl proxy-status'
echo; echo "## 4. name"
say 'istioctl proxy-config secret deploy/newsletter'
say "istioctl proxy-config secret deploy/newsletter -o json | jq -r '.dynamicActiveSecrets[0].secret.tlsCertificate.certificateChain.inlineBytes' | base64 -d | openssl x509 -noout -ext subjectAltName -dates"
echo; echo "## 5. mutual TLS on the node"
bash listen.sh 8 > l2.txt 2>&1 & sleep 4; say "$(call checkout)"; sleep 5; echo '$ ./listen.sh'; cat l2.txt
echo; echo "## 6. permissive: a caller with no proxy"
say 'kubectl apply -f office.yaml'; kubectl rollout status deploy/report -n office >/dev/null
say 'kubectl get pods -A -l app'; say 'kubectl get pods -n office'
say "$(report)"
echo; echo "## 7. strict"
say 'kubectl apply -f peerauthentication.yaml'; sleep 5
say "$(report)"
say "$(call newsletter)"; say "$(call checkout)"
echo; echo "## 8. policy"
say 'kubectl logs deploy/payments'; say 'kubectl apply -f authorizationpolicy.yaml'
python3 - <<'P'
import subprocess,time
t=time.time()
while subprocess.run("kubectl exec deploy/newsletter -- curl -s -o /dev/null -w '%{http_code}' payments/version",shell=True,capture_output=True,text=True).stdout!="403": time.sleep(.2)
print(f"[the policy works after {time.time()-t:.1f} s]",flush=True)
P
say "$(call newsletter)"; say 'kubectl logs deploy/payments'; say "$(call checkout)"; say 'kubectl logs deploy/payments'
say "$(report)"
echo; echo "## 9. canary"
say 'kubectl apply -f canary.yaml'; say 'kubectl apply -f payments-v2.yaml'; kubectl rollout status deploy/payments-v2 --timeout=120s; sleep 5
say "$N"
sed -i.b 's/weight: 100/weight: 90/;s/weight: 0$/weight: 10/' canary.yaml; diff canary.yaml.b canary.yaml; say 'kubectl apply -f canary.yaml'; sleep 5; say "$N"; say "$N"; say "$N"
say "kubectl exec deploy/newsletter -- curl -sS -w '\\n%{http_code}\\n' payments/version"
stop_if_full; docker exec $C-control-plane crictl images; kubectl top pod 2>/dev/null; echo end
