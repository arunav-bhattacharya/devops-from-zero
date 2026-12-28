#!/bin/bash
# How long until a new list works? Each change is tested with one call each half second, until the status changes. And the last call with the old answer: an open connection keeps the old list.
#   python3 redo/tools/turn.py kube 2 -- bash redo/brief/runs/d59/wait.sh > wait.log
. "$(dirname "$0")/lib.sh"; stop_if_full; up >/dev/null
kubectl apply -f shop.yaml -f office.yaml >/dev/null; kubectl config set-context --current --namespace shop >/dev/null
istioctl install --set profile=minimal -y >/dev/null 2>&1; for n in shop office; do kubectl label namespace $n istio-injection=enabled >/dev/null; kubectl rollout restart deployment -n $n >/dev/null; kubectl rollout status deploy -n $n --timeout=180s >/dev/null; done; settle; kubectl apply -f peerauthentication.yaml >/dev/null; sleep 15
{ cat authorizationpolicy.yaml; printf '    - from:\n        - source:\n            principals:\n              - cluster.local/ns/office/sa/report\n      to:\n        - operation:\n            methods: ["GET"]\n            paths: ["/version"]\n'; } > two.yaml; sed 's#ns/shop#ns/default#' authorizationpolicy.yaml > wrong.yaml
python3 - <<'P'
import subprocess, time
def sh(c): return subprocess.run(c, shell=True, capture_output=True, text=True).stdout.strip()
def ask(who): n, p = ("office", "report") if who == "report" else ("shop", who); return sh(f"kubectl exec -n {n} deploy/{p} -- curl -s -o /dev/null -w '%{{http_code}}' payments.shop/version")
def until(name, change, who, want, before, gap=0):
    for _ in range(before): ask(who)
    time.sleep(gap); t = time.time(); sh(change); first = None
    while time.time() - t < 90:
        c = ask(who)
        if c == want: break
        time.sleep(.5)
    s = time.time() - t; more = [ask(who) for _ in range(10)]
    print(f"{name}: {who} gets {c} after {s:.1f} s; then ten calls: {' '.join(more)}", flush=True)
def last(name, change, who, old):
    for _ in range(8): ask(who)
    t = time.time(); sh(change); seen = 0; n = k = 0
    while time.time() - t < 80:
        c = ask(who); n += 1
        if c == old: seen, k = time.time() - t, k + 1
    print(f"{name}: {n} calls in 80 s, {k} with the old answer {old}, the last one after {seen:.1f} s", flush=True)
for i in range(3):
    last("list applied", "kubectl apply -f authorizationpolicy.yaml", "newsletter", "200")
    last("list removed", "kubectl delete -f authorizationpolicy.yaml", "newsletter", "403")
for i in range(3):
    until("first list, calls directly before", "kubectl apply -f authorizationpolicy.yaml", "newsletter", "403", 5)
    until("list with the report, calls directly before", "kubectl apply -f two.yaml", "report", "200", 5)
    until("wrong name, calls directly before", "kubectl apply -f wrong.yaml", "checkout", "403", 5)
    until("right name again", "kubectl apply -f authorizationpolicy.yaml", "checkout", "200", 5)
    until("list removed", "kubectl delete -f authorizationpolicy.yaml", "newsletter", "200", 5)
P
kubectl get pods -n shop -o jsonpath='{.items[0].metadata.annotations}' | head -c 300; echo
kubectl exec deploy/payments -c istio-proxy -- pilot-agent request GET server_info 2>/dev/null | grep -i drain
stop_if_full; echo end
