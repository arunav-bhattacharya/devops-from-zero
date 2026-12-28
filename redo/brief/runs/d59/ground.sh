#!/bin/bash
# The small examples under the concepts: the address of a Pod, a copied label, the pass (token) of a Pod, a kind that Kubernetes does not know, the open connections.
#   redo/tools/m2.sh d59 lab redo/brief/runs/d59/ground.sh      writes ground.log
. "$(dirname "$0")/lib.sh"; exec > "$HERE/ground.log" 2>&1; up
WIDE="kubectl get pods -o custom-columns=NAME:.metadata.name,IP:.status.podIP"
kubectl apply -f shop.yaml >/dev/null; kubectl config set-context --current --namespace shop >/dev/null; kubectl wait --for=condition=Available deployment --all --timeout=300s >/dev/null; sleep 5
echo "## a. the address changes"; say "$WIDE"; say 'kubectl rollout restart deployment/newsletter'; kubectl rollout status deployment/newsletter >/dev/null; settle; say "$WIDE"
echo "## b. a label can be copied"; say 'kubectl run copy --image=nginx:1.28 --labels app=checkout'; kubectl wait --for=condition=Ready pod/copy --timeout=120s >/dev/null; say 'kubectl get pods -l app=checkout'; kubectl delete pod copy --now >/dev/null
echo "## c. a kind that Kubernetes does not know"; say 'kubectl get peerauthentication'; say 'kubectl apply -f peerauthentication.yaml'
say 'istioctl install --set profile=minimal -y' | grep -E '✔'; say 'kubectl get peerauthentication'; say 'kubectl get crd -o name' 
kubectl label namespace shop istio-injection=enabled; kubectl rollout restart deployment >/dev/null; kubectl rollout status deployment --timeout=300s >/dev/null; settle
echo "## d. the pass of a Pod: only the name and the end, never the full text"
PASS="kubectl exec deploy/newsletter -- cat /var/run/secrets/kubernetes.io/serviceaccount/token"
echo "\$ $PASS | cut -d. -f2 | (base64, then JSON)"; $PASS | python3 -c "
import sys,base64,json,time
p=sys.stdin.read().split('.'); d=json.loads(base64.urlsafe_b64decode(p[1]+'==')); print('parts:',len(p)); print('sub:',d['sub']); print('iss:',d['iss']); print('pod:',d['kubernetes.io']['pod']['name']); print('hours:',round((d['exp']-d['iat'])/3600,1))"
echo "the pass for istiod:"; kubectl exec deploy/newsletter -c istio-proxy -- cat /var/run/secrets/tokens/istio-token | python3 -c "
import sys,base64,json
d=json.loads(base64.urlsafe_b64decode(sys.stdin.read().split('.')[1]+'==')); print('sub:',d['sub'],' aud:',d['aud'],' hours:',round((d['exp']-d['iat'])/3600,1))"
echo "## e. one changed letter: Kubernetes checks the signature (TokenReview)"
T=$($PASS); python3 - "$T" <<'P' | while read name tok; do printf '%s: ' "$name"; printf '{"apiVersion":"authentication.k8s.io/v1","kind":"TokenReview","spec":{"token":"%s"}}' "$tok" | kubectl create -f - -o jsonpath='{.status.authenticated} {.status.user.username}{"\n"}'; done
import sys,base64
a,b,c=sys.argv[1].split('.'); raw=base64.urlsafe_b64decode(b+'=='); new=base64.urlsafe_b64encode(raw.replace(b'newsletter',b'newslettex',1)).decode().rstrip('=')
print('as_it_is',sys.argv[1]); print('one_letter_changed','.'.join([a,new,c]))
P
echo "## f. who asks istiod before a Pod is made"; say 'kubectl get mutatingwebhookconfigurations'
stop_if_full; echo end
