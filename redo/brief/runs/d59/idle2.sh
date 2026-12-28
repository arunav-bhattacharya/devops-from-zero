#!/bin/bash
# The hardest claim, "wait one minute", again: nobody calls for 20, 40, 50 and 60 seconds after the new list, then ten calls come. Three times each.
# Then a caller that never stops: one call after the other for 70 seconds after the list.
#   python3 redo/tools/turn.py kube 2 -- bash redo/brief/runs/d59/idle2.sh LOG
. "$(dirname "$0")/lib.sh"; exec > "$HERE/$1" 2>&1; echo "processors of Docker: $(docker info -f '{{.NCPU}}')"; stop_if_full; up >/dev/null
kubectl apply -f shop.yaml >/dev/null; kubectl config set-context --current --namespace shop >/dev/null
istioctl install --set profile=minimal -y >/dev/null 2>&1; kubectl label namespace shop istio-injection=enabled >/dev/null; kubectl rollout restart deployment >/dev/null; kubectl rollout status deploy --timeout=300s >/dev/null; settle; kubectl apply -f peerauthentication.yaml >/dev/null; sleep 60
kubectl get pods --no-headers | awk '{print $1, $2}'
python3 - <<'P'
import subprocess, time
def sh(c): return subprocess.run(c, shell=True, capture_output=True, text=True).stdout.strip()
def ask(): return sh("kubectl exec deploy/newsletter -- curl -s -o /dev/null -w '%{http_code}' payments/version")
for wait in (20, 40, 50, 60):
    for i in range(3):
        before = " ".join(ask() for _ in range(8))
        sh("kubectl apply -f authorizationpolicy.yaml"); time.sleep(wait)
        print(f"before: {before} | no call for {wait} s after the change, then ten calls: {' '.join(ask() for _ in range(10))}", flush=True)
        sh("kubectl delete -f authorizationpolicy.yaml"); time.sleep(60)
for i in range(2):
    for _ in range(8): ask()
    sh("kubectl apply -f authorizationpolicy.yaml"); t = time.time(); old = []; n = 0
    while time.time() - t < 70:
        s = time.time() - t; n += 1
        if ask() == "200": old.append(f"{s:.1f}")
    print(f"calls all the time: {n} calls in 70 s, old answer 200 at second: {' '.join(old) or 'never'}", flush=True)
    sh("kubectl delete -f authorizationpolicy.yaml"); time.sleep(60)
P
kubectl exec deploy/payments -c istio-proxy -- pilot-agent request GET server_info 2>/dev/null | grep '"drain_time"'
stop_if_full; echo end
