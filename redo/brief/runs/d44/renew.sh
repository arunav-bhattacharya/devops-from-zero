#!/bin/bash
# The one certificate and the controller one more time: in calm.sh, the strict check of Python 3.13 refused the simple practice authority, so here this check is off; curl accepts it. calm.sh was itself needed, because the computer was too busy in film.sh and extra.sh (load over 90). All calls come from a Pod, so no tunnel can break.
V=z N=9; . "$(dirname "$0")/lib.sh"; up; date; uptime
kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f bookshop-health.yaml -f invoices-claim.yaml -f invoices-stay.yaml >/dev/null
for a in invoices invoices-new; do kubectl expose deployment $a --port=80 --target-port=8000 >/dev/null; done; kubectl scale deployment/bookshop --replicas=1; ready basket bookshop invoices invoices-new
kubectl exec deployment/invoices -- python save.py 1042 40; ./make-cert.sh; helm install envoy-gateway oci://docker.io/envoyproxy/gateway-helm --version v1.10.1 -n envoy-gateway-system --create-namespace >/dev/null; kubectl wait -n envoy-gateway-system deployment/envoy-gateway --for=condition=Available --timeout=5m
kubectl create secret tls bookshop-cert --cert=cert/door.crt --key=cert/door.key; kubectl apply -f gateway-class.yaml -f gateway.yaml -f route-shop.yaml -f route-invoices-weight.yaml; kubectl wait gateway/bookshop --for=condition=Programmed --timeout=180s; kubectl rollout status -n envoy-gateway-system deployment/bookshop-door | tail -1; sleep 5
SEC() { kubectl create secret tls bookshop-cert --cert=cert/$1.crt --key=cert/door.key --dry-run=client -o yaml | kubectl apply -f - 2>/dev/null; }
cat > one.py <<'P'
import socket, ssl, sys
x = ssl.create_default_context(cadata=sys.argv[3]); x.verify_flags &= ~ssl.VERIFY_X509_STRICT
try:
    s = x.wrap_socket(socket.create_connection(("bookshop-door.envoy-gateway-system", 443), timeout=10), server_hostname=sys.argv[1] + ".bookshop.example")
    s.sendall(f"GET {sys.argv[2]} HTTP/1.1\r\nHost: {sys.argv[1]}.bookshop.example\r\nConnection: close\r\n\r\n".encode()); d = b""
    while (b := s.recv(4000)): d += b
    print(d.decode().split("\r\n")[0], "|", d.decode().split("\r\n\r\n")[1].strip().replace("\r\n", " "))
except Exception as e: print(type(e).__name__, str(e)[:110])
P
P=$(kubectl get pods -l app=bookshop -o name | head -1)
E1() { kubectl exec -i $P -- python - $1 ${2:-/} "$(cat cert/ca.crt)" < one.py 2>&1 | head -1; }
echo "## a good certificate"; for h in shop invoices; do E1 $h; done
(cd cert; O=/opt/homebrew/bin/openssl; ext() { printf 'subjectAltName=DNS:*.bookshop.example\n' > o.ext; $O req -new -key door.key -subj '/CN=*.bookshop.example' -out o.csr; }; ext
$O x509 -req -in o.csr -CA ca.crt -CAkey ca.key -extfile o.ext -not_before 20260901000000Z -not_after 20261130000000Z -out old.crt 2>/dev/null; for d in 61 62 63; do $O x509 -req -in o.csr -CA ca.crt -CAkey ca.key -extfile o.ext -days $d -out new$d.crt 2>/dev/null; done)
cat > swap.py <<'P'
# asks for the certificate of the door again and again, and prints when it changes
import socket, ssl, sys, time
x = ssl.create_default_context(cadata=sys.argv[1]); x.verify_flags &= ~ssl.VERIFY_X509_STRICT; t0 = time.time(); last = None; bad = good = 0
while time.time() - t0 < float(sys.argv[2]):
    try:
        s = x.wrap_socket(socket.create_connection(("bookshop-door.envoy-gateway-system", 443), timeout=3), server_hostname="shop.bookshop.example"); d = s.getpeercert()["notAfter"]; s.close(); good += 1
    except Exception as e: d = type(e).__name__ + " " + str(e)[:60]; bad += 1
    if d != last: print(f"{time.time():.1f}", d, flush=True); last = d
    time.sleep(.1)
print("good", good, "bad", bad)
P
echo "## a renewal: a new good certificate in place of a good one"
for d in 61 62 63; do kubectl exec -i $P -- python - "$(cat cert/ca.crt)" 100 < swap.py > swap$d.txt & q=$!; sleep 6; T=$(now); SEC new$d >/dev/null; wait $q; echo "new file in the Secret at $T"; cat swap$d.txt; done; kubectl get pods -n envoy-gateway-system
echo "## the controller is away"; G="-n envoy-gateway-system"; kubectl scale $G deployment/envoy-gateway --replicas=0; sleep 15; kubectl get pods $G; E1 invoices /1042; E1 shop; kubectl scale $G deployment/envoy-gateway --replicas=1; kubectl rollout status $G deployment/envoy-gateway | tail -1; sleep 5
echo "## an old certificate in the Secret"; SEC old; sleep 60; for h in shop invoices; do echo "$h: $(E1 $h)"; done; kubectl get gateway; kubectl get gateway bookshop -o jsonpath='{range .status.listeners[*].conditions[*]}{.type} {.status} {.reason}: {.message}{"\n"}{end}'; kubectl get pods $G
SEC door; T=$(now); for _ in $(seq 400); do E1 shop | grep -q Bookshop && break; done; echo "back after $(since $T)"
echo end
