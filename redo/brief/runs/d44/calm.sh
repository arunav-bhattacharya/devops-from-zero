#!/bin/bash
# The two proxies, the one certificate, the controller and the end of the disk one more time, because the computer was too busy in film.sh and extra.sh (load over 90). All calls come from a Pod, so no tunnel can break.
V=y N=9; . "$(dirname "$0")/lib.sh"; up; date; uptime
kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f bookshop-health.yaml -f invoices-claim.yaml -f invoices-stay.yaml >/dev/null
for a in invoices invoices-new; do kubectl expose deployment $a --port=80 --target-port=8000 >/dev/null; done; kubectl scale deployment/bookshop --replicas=1; ready basket bookshop invoices invoices-new
kubectl exec deployment/invoices -- python save.py 1042 40; ./make-cert.sh; helm install envoy-gateway oci://docker.io/envoyproxy/gateway-helm --version v1.10.1 -n envoy-gateway-system --create-namespace >/dev/null; kubectl wait -n envoy-gateway-system deployment/envoy-gateway --for=condition=Available --timeout=5m
kubectl create secret tls bookshop-cert --cert=cert/door.crt --key=cert/door.key; kubectl apply -f gateway-class.yaml -f gateway.yaml -f route-shop.yaml -f route-invoices-weight.yaml; kubectl wait gateway/bookshop --for=condition=Programmed --timeout=180s; kubectl rollout status -n envoy-gateway-system deployment/bookshop-door | tail -1; sleep 5
SEC() { kubectl create secret tls bookshop-cert --cert=cert/$1.crt --key=cert/door.key --dry-run=client -o yaml | kubectl apply -f - 2>/dev/null; }
echo "## the last day of the one certificate: all names"; O=/opt/homebrew/bin/openssl; (cd cert; $O req -new -key door.key -subj '/CN=*.bookshop.example' -out o.csr; printf 'subjectAltName=DNS:*.bookshop.example\n' > o.ext; $O x509 -req -in o.csr -CA ca.crt -CAkey ca.key -extfile o.ext -not_before 20260901000000Z -not_after 20261130000000Z -out old.crt 2>/dev/null)
cat > one.py <<'P'
import socket, ssl, sys
x = ssl.create_default_context(cadata=sys.argv[3])
try:
    s = x.wrap_socket(socket.create_connection(("bookshop-door.envoy-gateway-system", 443), timeout=10), server_hostname=sys.argv[1] + ".bookshop.example")
    s.sendall(f"GET {sys.argv[2]} HTTP/1.1\r\nHost: {sys.argv[1]}.bookshop.example\r\nConnection: close\r\n\r\n".encode()); d = b""
    while (b := s.recv(4000)): d += b
    print(d.decode().split("\r\n")[0], "|", d.decode().split("\r\n\r\n")[1].strip().replace("\r\n", " "))
except Exception as e: print(type(e).__name__, str(e)[:110])
P
P=$(kubectl get pods -l app=bookshop -o name | head -1)
E1() { kubectl exec -i $P -- python - $1 ${2:-/} "$(cat cert/ca.crt)" < one.py 2>&1 | head -1; }
SEC old; for _ in $(seq 60); do E1 shop | grep -q expired && break; sleep .5; done; for h in shop invoices; do echo "$h: $(E1 $h)"; done
for r in 1 2 3; do SEC door; T=$(now); for _ in $(seq 400); do E1 shop | grep -q Bookshop && break; done; echo "run $r: the new certificate is at the door after $(since $T)"; [ $r = 3 ] || { SEC old; for _ in $(seq 60); do E1 shop | grep -q expired && break; sleep .5; done; }; done; kubectl get pods -n envoy-gateway-system
cat > loop.py <<'P'
import ssl, time, collections, socket
c = collections.Counter(); end = time.time() + 30; x = ssl._create_unverified_context(); lost = []
while time.time() < end:
    t = time.time()
    try:
        s = x.wrap_socket(socket.create_connection(("bookshop-door.envoy-gateway-system", 443), timeout=2), server_hostname="shop.bookshop.example")
        s.sendall(b"GET / HTTP/1.1\r\nHost: shop.bookshop.example\r\nConnection: close\r\n\r\n"); k = s.recv(100).decode().split("\r\n")[0] or "empty"; s.close()
    except OSError as e: k = type(e).__name__
    c[k] += 1; lost += [] if "200" in k else [round(30 - (end - t), 1)]
    time.sleep(.05)
print(dict(c), "| lost at second", (lost[0], "to", lost[-1]) if lost else "none")
P
G="-n envoy-gateway-system"; P=$(kubectl get pods -l app=bookshop -o name | head -1); door() { kubectl get pods $G -o name | grep bookshop-door | head -1; }; ok() { for _ in $(seq 60); do [ "$(kubectl get deployment bookshop-door $G -o jsonpath='{.status.readyReplicas}/{.status.replicas}')" = "$1/$1" ] && break; sleep 1; done; sleep 6; }
echo "## two proxies, nobody deletes"; ok 2; kubectl exec -i $P -- python - < loop.py
echo "## two proxies, one is deleted at about second 8"; for r in 1 2 3; do ok 2; kubectl exec -i $P -- python - < loop.py & q=$!; sleep 8; kubectl delete $G $(door) --wait=false >/dev/null; wait $q; done
echo "## two proxies, one is killed with no time to end"; for r in 1 2 3; do ok 2; kubectl exec -i $P -- python - < loop.py & q=$!; sleep 8; kubectl delete $G $(door) --grace-period=0 --force >/dev/null 2>&1; wait $q; done
sed 's/replicas: 2/replicas: 1/' gateway-class.yaml > one.yaml; kubectl apply -f one.yaml; ok 1; kubectl get pods $G
echo "## one proxy, it is killed"; for r in 1 2 3; do ok 1; kubectl exec -i $P -- python - < loop.py & q=$!; sleep 8; kubectl delete $G $(door) --grace-period=0 --force >/dev/null 2>&1; wait $q; done
kubectl apply -f gateway-class.yaml >/dev/null; ok 2
echo "## the controller is away"; kubectl scale $G deployment/envoy-gateway --replicas=0; sleep 10; kubectl get pods $G; E1 invoices /1042; E1 shop; kubectl scale $G deployment/envoy-gateway --replicas=1
echo "## who deletes the disk"; say kubectl delete pvc invoice-files --wait=false; say kubectl get pvc; say kubectl delete deployment invoices invoices-new; for _ in $(seq 240); do [ -z "$(kubectl get pv -o name)" ] && break; sleep 1; done; say kubectl get pvc; say kubectl get pv
uptime; echo end
