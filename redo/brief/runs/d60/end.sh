#!/bin/bash
# What stops and what goes on when the root of Linkerd ends?   redo/tools/m2.sh d60 lab redo/brief/runs/d60/end.sh      (END=minutes, writes end.log)
. "$(dirname "$0")/lib.sh"; exec > "$HERE/end${RUN:-}.log" 2>&1
sysctl -n hw.ncpu machdep.cpu.brand_string; docker version --format '{{.Server.Version}}'; kind version; linkerd version --client; which step openssl uv
END=${END:-9}; up
say 'kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml'
say 'linkerd check --pre' | tail -5; say 'linkerd install --crds | kubectl apply -f -' | tail -3
say "./certificates.sh certs $END"; T0=$(date +%s); STOP=$((T0+END*60)); echo "[start $(now), end $(date -u -r $STOP +%H:%M:%S)]"
say 'linkerd install --values linkerd-values.yaml --identity-trust-anchors-file certs/ca.crt --identity-issuer-certificate-file certs/issuer.crt --identity-issuer-key-file certs/issuer.key | kubectl apply -f -' | tail -3
say 'linkerd check'; echo "[$(now)]"
say 'kubectl create namespace rowboat'; say 'kubectl annotate namespace rowboat linkerd.io/inject=enabled'; say 'kubectl config set-context --current --namespace rowboat'; say 'kubectl apply -f rowboat.yaml'
cat > tcp.yaml <<'Y'
apiVersion: apps/v1
kind: Deployment
metadata: { name: tcp }
spec:
  selector: { matchLabels: { app: tcp } }
  template:
    metadata: { labels: { app: tcp } }
    spec:
      containers: [{ name: web, image: "python:3.13-slim", command: [python, -c, "import socketserver\nclass H(socketserver.StreamRequestHandler):\n  def handle(s):\n    s.wfile.write(b'hello\\n')\n    for l in s.rfile: s.wfile.write(l)\nsocketserver.ThreadingTCPServer(('',5432),H).serve_forever()"] }]
---
apiVersion: v1
kind: Service
metadata: { name: tcp }
spec: { selector: { app: tcp }, ports: [{ port: 5432 }] }
---
apiVersion: v1
kind: Pod
metadata: { name: plain, annotations: { linkerd.io/inject: disabled } }
spec: { containers: [{ name: web, image: "python:3.13-slim", command: [sleep, "9999"] }] }
Y
kubectl apply -f tcp.yaml >/dev/null; kubectl rollout status deploy --timeout=180s >/dev/null; kubectl wait --for=condition=Ready pod --all --timeout=120s >/dev/null
say 'kubectl get pods'; say 'curl localhost:8600/rent'; say 'linkerd check --proxy -n rowboat' | grep -v '^√'
say 'linkerd identity -n rowboat deploy/boats' | grep -A3 -E 'Validity|Subject:|Issuer:' ; say 'linkerd identity -n rowboat -l app=boats' | grep -E -A3 'Validity|Subject:|Issuer:|DNS'
# open connections: one HTTP and one raw TCP, a call each 2 seconds. Log only changes
cat > open.py <<'P'
import http.client, socket, sys, time
kind, gap, stop = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); last = None; n = 0
def say(x):
    global last, n
    n += 1
    if x != last: print(time.strftime("%H:%M:%S", time.gmtime()), kind, f"gap {gap:g} s, call {n}:", x, flush=True); last = x
if kind == "http": c = http.client.HTTPConnection("boats", timeout=5); c.connect(); s0 = c.sock
if kind == "tcp": s = socket.create_connection(("tcp", 5432), 5); f = s.makefile("rwb"); say(f.readline())
while time.time() < stop:
    try:
        if kind == "http": c.request("GET", "/free"); r = c.getresponse(); b = r.read(); say(f"{r.status} {b[:40]} same connection: {c.sock is s0} {r.getheader('l5d-proxy-error')}")
        if kind == "tcp": f.write(b"ping\n"); f.flush(); say(f.readline())
        if kind == "rent": h = http.client.HTTPConnection("app", timeout=5); h.request("GET", "/rent"); r = h.getresponse(); say(f"{r.status} {r.read()[:60]}")
        if kind == "new":
            h = http.client.HTTPConnection("boats", timeout=5); h.request("GET", "/free"); r = h.getresponse(); say(f"{r.status} {r.read()[:60]} {r.getheader('l5d-proxy-error')}")
        if kind == "newtcp": t = socket.create_connection(("tcp", 5432), 5); t.settimeout(5); say(t.recv(20)); t.close()
    except Exception as e:
        say(repr(e))
        if kind == "http": c = http.client.HTTPConnection("boats", timeout=5)
    time.sleep(gap)
print("last", kind, gap, last)
P
for a in "http 2" "new 2" "new 30" "tcp 2" "newtcp 2"; do kubectl exec -i deploy/app -c web -- python - $a $((STOP+240)) < open.py > "o.${a// /-}" 2>&1 & done
# booking gets no calls in the meantime, as at night
[ -z "$BUSY" ] || kubectl exec -i plain -- python - rent 2 $((STOP+240)) < open.py > o.rent 2>&1 &
kubectl exec -i plain -- python - new 2 $((STOP+240)) < open.py > o.plain 2>&1 &
while [ $(date +%s) -lt $((STOP-20)) ]; do sleep 1; done; echo "[$(now)] 20 s before"; kubectl exec plain -- python -c 'import urllib.request as u;print(u.urlopen("http://app/rent").read())'
say 'curl -sS localhost:8600/rent'
while [ $(date +%s) -lt $((STOP+3)) ]; do sleep .5; done
for i in 1 2 3 4 5 6; do echo "[$(now)]"; say "curl -sS -w '%{http_code} %{time_total}s\n' localhost:8600/rent"; sleep 5; done
say 'kubectl get pods -A'; say 'linkerd check'; say 'linkerd check --proxy -n rowboat' | tail -30
say 'kubectl logs deploy/app -c web'; say 'kubectl logs deploy/app -c linkerd-proxy --tail=12'; say 'kubectl logs deploy/boats -c linkerd-proxy --tail=8'
say 'kubectl logs -n linkerd deploy/linkerd-identity -c identity --tail=8'
echo "[$(now)] a new Pod"; say 'kubectl rollout restart deploy/booking'; sleep 45; say 'kubectl get pods'; P=$(kubectl get pods -l app=booking --sort-by=.metadata.creationTimestamp -o name | tail -1); say "kubectl logs $P -c linkerd-proxy --tail=8"; kubectl describe $P | tail -8 | clean
echo "[$(now)] all apps again"; say 'kubectl rollout restart deploy/app deploy/boats'; sleep 20; say 'kubectl get pods'; say "curl -sS -w '%{http_code}\n' localhost:8600/rent"
while [ $(date +%s) -lt $((STOP+245)) ]; do sleep 1; done
for f in o.*; do echo "== $f"; cat $f; done
echo "[$(now)] restart of the control plane"; say 'kubectl rollout restart -n linkerd deploy'; sleep 40; say 'kubectl get pods -n linkerd'
echo "[$(now)] repair"; say './certificates.sh new 5000'
R=$(date +%s)
say 'linkerd upgrade --identity-trust-anchors-file new/ca.crt --identity-issuer-certificate-file new/issuer.crt --identity-issuer-key-file new/issuer.key | kubectl apply -f -' | tail -4
say 'linkerd upgrade --force --identity-trust-anchors-file new/ca.crt --identity-issuer-certificate-file new/issuer.crt --identity-issuer-key-file new/issuer.key | kubectl apply -f -' | tail -4
say 'kubectl get pods -n linkerd'; for d in linkerd-identity linkerd-destination linkerd-proxy-injector; do say "kubectl rollout status -n linkerd deploy/$d --timeout=120s" | tail -1; done
say 'linkerd check --proxy' | grep -v '^√'; say 'kubectl rollout restart deploy'; say 'kubectl rollout status deploy --timeout=120s' | tail -3; echo "[repair took $(($(date +%s)-R)) s]"
settle; say 'curl -sS localhost:8600/rent'; say 'linkerd check --proxy'
docker exec $C-control-plane crictl images | clean; echo end
