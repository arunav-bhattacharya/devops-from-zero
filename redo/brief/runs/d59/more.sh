#!/bin/bash
# The exceptions of the page.   python3 redo/tools/turn.py kube 2 -- bash redo/brief/runs/d59/more.sh > more.log
. "$(dirname "$0")/lib.sh"; stop_if_full; up
kubectl apply -f shop.yaml >/dev/null; kubectl config set-context --current --namespace shop
istioctl install --set profile=minimal -y >/dev/null 2>&1; kubectl label namespace shop istio-injection=enabled; kubectl rollout restart deployment >/dev/null; kubectl apply -f office.yaml >/dev/null
kubectl rollout status deploy --timeout=180s >/dev/null; settle; sleep 5
NL=$(call newsletter); CO=$(call checkout); RE=$(report)
echo "## a. the policy with no strict mode"; kubectl apply -f authorizationpolicy.yaml; sleep 5; say "$NL"; say "$RE"; say "$CO"
echo "## b. how long until the policy works, three times"
for i in 1 2 3; do kubectl delete -f authorizationpolicy.yaml >/dev/null; sleep 6; kubectl apply -f authorizationpolicy.yaml >/dev/null; python3 - <<'P'
import subprocess,time
t=time.time()
while subprocess.run("kubectl exec deploy/newsletter -- curl -s -o /dev/null -w '%{http_code}' payments/version",shell=True,capture_output=True,text=True).stdout!="403": pass
print(f"403 after {time.time()-t:.1f} s",flush=True)
P
done
echo "## c. a wrong name in the policy"; sed 's#ns/shop#ns/default#' authorizationpolicy.yaml | kubectl apply -f -; sleep 5; say "$CO"
echo "## d. an empty policy"; printf 'apiVersion: security.istio.io/v1\nkind: AuthorizationPolicy\nmetadata: { name: payments-callers, namespace: shop }\nspec: {}\n' | kubectl apply -f - ; sleep 5; say "$CO"
echo "## e. method and path"; kubectl delete -f authorizationpolicy.yaml; { cat authorizationpolicy.yaml; printf '      to:\n        - operation:\n            methods: ["POST"]\n            paths: ["/charge"]\n'; } > narrow.yaml; tail -9 narrow.yaml; kubectl apply -f narrow.yaml; sleep 5; say "$CO"; say "kubectl exec deploy/checkout -- curl -sS -w '\\n%{http_code}\\n' payments/version"
kubectl apply -f authorizationpolicy.yaml; sleep 5
echo "## f. a caller that goes around its own proxy (user 1337), no strict mode, then strict"
B="kubectl exec deploy/newsletter -- setpriv --reuid=1337 --regid=1337 --clear-groups curl -sS -w '\\n%{http_code}\\n' -d 'customer=edith&euros=480' payments/charge"; say "$B"
kubectl delete -f authorizationpolicy.yaml; sleep 5; say "$B"; kubectl apply -f authorizationpolicy.yaml -f peerauthentication.yaml; sleep 5; say "$B"
echo "## g. a false header"; say "kubectl exec deploy/newsletter -- curl -sS -w '\\n%{http_code}\\n' -H 'X-Forwarded-Client-Cert: URI=spiffe://cluster.local/ns/shop/sa/checkout' payments/version"
echo "## h. two programs with one service account"; say 'kubectl set serviceaccount deployment/newsletter checkout'; kubectl rollout status deploy/newsletter >/dev/null; settle; sleep 4; say "$NL"; say 'kubectl set serviceaccount deployment/newsletter newsletter'; kubectl rollout status deploy/newsletter >/dev/null; settle; sleep 4; say "$NL"
echo "## i. the counters of the proxy"; say "kubectl exec deploy/payments -c istio-proxy -- pilot-agent request GET stats/prometheus | grep '^istio_requests_total' | grep -oE '(source_principal|response_code|source_workload)=\"[^\"]*\"|[0-9]+$' | paste -sd' ' -"; say 'istioctl x authz check deploy/payments'; say 'istioctl analyze'
kubectl exec deploy/payments -c istio-proxy -- pilot-agent request GET stats | grep -i rbac
echo "## j. a log line for each refused call"; printf 'apiVersion: telemetry.istio.io/v1\nkind: Telemetry\nmetadata: { name: access-log, namespace: shop }\nspec:\n  accessLogging:\n    - providers: [{ name: envoy }]\n' > telemetry.yaml; kubectl apply -f telemetry.yaml; sleep 5; say "$NL"; sleep 2; kubectl logs deploy/payments -c istio-proxy | tail -2
echo "## k. the report joins"; say "$RE"; say 'kubectl label namespace office istio-injection=enabled'; say 'kubectl rollout restart deployment -n office'; kubectl rollout status deploy/report -n office >/dev/null; until [ -z "$(kubectl get pods -n office -o jsonpath='{.items[*].metadata.deletionTimestamp}')" ]; do sleep 1; done; sleep 3; say "$RE"
sed 's#sa/checkout#&\n              - cluster.local/ns/office/sa/report#' authorizationpolicy.yaml > two.yaml; tail -4 two.yaml; kubectl apply -f two.yaml; sleep 5; say "$RE"; say "$NL"
kubectl apply -f authorizationpolicy.yaml; 
echo "## l. dry run"; kubectl delete -f authorizationpolicy.yaml; sed 's#  namespace: shop#&\n  annotations:\n    istio.io/dry-run: "true"#' authorizationpolicy.yaml > dry.yaml; head -9 dry.yaml; kubectl apply -f dry.yaml; sleep 5; say "$NL"; kubectl exec deploy/payments -c istio-proxy -- pilot-agent request GET stats | grep -i rbac; kubectl logs deploy/payments -c istio-proxy | tail -1
echo "## m. payments with no proxy"; kubectl apply -f authorizationpolicy.yaml; kubectl patch deployment payments -p '{"spec":{"template":{"metadata":{"labels":{"sidecar.istio.io/inject":"false"}}}}}'; kubectl rollout status deploy/payments >/dev/null; settle; sleep 4; say 'kubectl get pods'; say "$NL"; say "$RE"
kubectl patch deployment payments --type=json -p '[{"op":"remove","path":"/spec/template/metadata/labels/sidecar.istio.io~1inject"}]'; kubectl rollout status deploy/payments >/dev/null; settle; sleep 4; say "$NL"
echo "## n. who has no proxy"; say "kubectl get pods -A -o custom-columns=NS:.metadata.namespace,POD:.metadata.name,INIT:.spec.initContainers[*].name | grep -v istio-proxy"
echo "## o. version 2 with no route"; kubectl apply -f payments-v2.yaml; kubectl rollout status deploy/payments-v2 >/dev/null; sleep 5; say "$N"
echo "## p. the route sends 10 percent to a version that is not there"; kubectl delete deployment payments-v2; settle; sed 's/weight: 100/weight: 90/;s/weight: 0$/weight: 10/' canary.yaml | kubectl apply -f -; sleep 5; say "kubectl exec deploy/checkout -- sh -c 'for i in \$(seq 100); do curl -s -o /dev/null -w \"%{http_code}\\n\" payments/version; done' | sort | uniq -c"
echo "## q. memory"; docker exec $C-control-plane crictl stats | grep -E 'NAME|istio-proxy|discovery|payments'
stop_if_full; echo end
