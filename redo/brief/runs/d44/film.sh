#!/bin/bash
# The commands of the film, in the order of the story. Then the extra measurements for the page.
. "$(dirname "$0")/lib.sh"; up; date; curl --version | head -1; kubectl version | clean; helm version --short
say kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f bookshop-health.yaml -f invoices.yaml; ready basket bookshop invoices
echo "## a Service gives no door to the world"
say kubectl exec deployment/invoices -- python save.py 1042 40; say kubectl get service invoices
IP=$(kubectl get service invoices -o jsonpath='{.spec.clusterIP}'); say kubectl exec deployment/basket -- sh -c "echo inside: && exec 3<>/dev/tcp/invoices/80" ; sh_ "kubectl exec deployment/bookshop -- python -c 'import urllib.request as u; print(u.urlopen(\"http://invoices/1042\").read().decode())'"; say curl --max-time 5 http://$IP/1042
echo "## fourteen doors (the addresses are written by hand, because kind has no cloud)"
i=10; for n in shop search account payments delivery reviews gifts help newsletter authors returns jobs press invoices; do i=$((i+1)); kubectl create service loadbalancer $n-door --tcp=443:8000 >/dev/null; [ $n = shop ] && say kubectl get services shop-door; kubectl patch service $n-door --subresource=status -p "{\"status\":{\"loadBalancer\":{\"ingress\":[{\"ip\":\"203.0.113.$i\"}]}}}" >/dev/null; done
say kubectl get services; sh_ "kubectl get services | grep -c LoadBalancer"; kubectl get services -o name | grep -- -door | xargs kubectl delete >/dev/null
echo "## the old certificate of one door"
mkdir old; cp make-cert.sh old; (cd old; ./make-cert.sh 90; cd cert; O=/opt/homebrew/bin/openssl; $O req -new -key door.key -subj /CN=invoices.bookshop.example -out o.csr; printf 'subjectAltName=DNS:invoices.bookshop.example\n' > o.ext; $O x509 -req -in o.csr -CA ca.crt -CAkey ca.key -extfile o.ext -not_before 20260901000000Z -not_after 20261130000000Z -out old.crt; $O x509 -in old.crt -noout -enddate
printf 'server { listen 443 ssl; ssl_certificate /c/old.crt; ssl_certificate_key /c/door.key; location / { return 200 "Invoice 1042: 40 euros\\n"; } }\n' > site.conf)
docker network create $X-net >/dev/null; docker run -d --name $X-old --network $X-net --network-alias invoices.bookshop.example nginx:1.28 sleep 600 >/dev/null; docker exec $X-old mkdir /c; for f in old.crt door.key ca.crt; do docker cp -q old/cert/$f $X-old:/c/$f; done; docker cp -q old/cert/site.conf $X-old:/etc/nginx/conf.d/default.conf; docker exec -d $X-old nginx -g 'daemon off;'; sleep 2
sh_ "docker exec -e CURL_CA_BUNDLE=/c/ca.crt $X-old curl -sS https://invoices.bookshop.example/1042"
echo "## the kinds do not exist yet"; ./make-cert.sh; say kubectl apply -f gateway.yaml
T=$(now); say helm install envoy-gateway oci://docker.io/envoyproxy/gateway-helm --version v1.10.1 -n envoy-gateway-system --create-namespace; say kubectl wait -n envoy-gateway-system deployment/envoy-gateway --for=condition=Available --timeout=5m; echo "installed after $(since $T)"
sh_ "kubectl api-resources --api-group=gateway.networking.k8s.io"
say kubectl create secret tls bookshop-cert --cert=cert/door.crt --key=cert/door.key
say kubectl apply -f gateway-class.yaml -f gateway.yaml; T=$(now); say kubectl wait gateway/bookshop --for=condition=Programmed --timeout=180s; echo "door after $(since $T)"; say kubectl get gateway; say kubectl get pods -n envoy-gateway-system; say kubectl get services -n envoy-gateway-system; say kubectl get gatewayclass
forward
echo "## the first route"; sh_ "curl -K door.txt -i $U/1042"; say kubectl apply -f route-invoices.yaml; sleep 3; say curl -K door.txt $U/1042; say kubectl apply -f route-shop.yaml; sleep 3; say curl -K door.txt https://shop.bookshop.example/; say curl -K door.txt $U/1042; say curl -K door.txt -i https://help.bookshop.example/; say curl -K door.txt https://bookshop.example/; say kubectl get httproutes
sh_ "curl -K door.txt -v $U/1042"
sh_ "curl -K door.txt -o /dev/null -w '%{ssl_verify_result} %{http_code}\n' $U/1042"
echo "## one wrong letter"; say kubectl apply -f route-invoices-wrong.yaml; sleep 3; say curl -K door.txt -i $U/1042; say kubectl get httproutes; say kubectl describe httproute invoices; say kubectl apply -f route-invoices.yaml; sleep 3; say curl -K door.txt $U/1042
echo "## the new version, a small share"; say kubectl apply -f invoices-new.yaml; ready invoices-new; say kubectl apply -f route-invoices-weight.yaml; sleep 3
L='for i in $(seq 10); do curl -K door.txt '$U'/; done'; for r in 1 2 3; do sh_ "$L | sort | uniq -c"; done
L='for i in $(seq 100); do curl -K door.txt '$U'/; done'; for r in 1 2 3 4 5; do sh_ "$L | sort | uniq -c"; done
L='for i in $(seq 100); do curl -K door.txt '$U'/1042; done'; for r in 1 2 3; do sh_ "$L | sort | uniq -c"; done
echo "## where the file stands"; sh_ "kubectl exec deployment/invoices -- ls /invoices"; sh_ "kubectl exec deployment/invoices-new -- ls /invoices"; say kubectl apply -f route-invoices.yaml; sleep 2; sh_ "kubectl get pods | grep invoices"; say curl -K door.txt $U/1042; say kubectl delete pod -l app=invoices; ready invoices; sleep 3; sh_ "kubectl get pods | grep invoices"; say curl -K door.txt $U/1042
echo "## a restart of the container only"; kubectl exec deployment/invoices -- python save.py 1042 40; kubectl exec deployment/invoices -- sh -c 'kill 1' ; kubectl exec deployment/invoices -- python -c 'import os; os.kill(1, 9)'; sleep 4; kubectl get pods -l app=invoices; docker exec $C-control-plane sh -c 'crictl stop $(crictl ps --name invoices -q | head -2)' >/dev/null; sleep 5; kubectl get pods; ready invoices; sleep 2; say curl -K door.txt $U/1042
echo "## the claim"; say kubectl get storageclass; say kubectl apply -f invoices-claim.yaml; sleep 2; say kubectl get pvc; kubectl describe pvc invoice-files | tail -5; say kubectl apply -f invoices-stay.yaml; ready invoices invoices-new; calm; say kubectl get pvc; say kubectl get pv; say kubectl exec deployment/invoices -- python save.py 1042 40; say curl -K door.txt $U/1042
for r in 1 2 3; do say kubectl delete pod -l app=invoices; ready invoices; sleep 2; say curl -K door.txt $U/1042; done
say kubectl apply -f route-invoices-weight.yaml; sleep 3; for r in 1 2 3; do sh_ "$L | sort | uniq -c"; done
say kubectl exec deployment/invoices -- df -h /invoices
echo "## all customers to the new version"; sed -e 's/weight: 9/weight: 0/' route-invoices-weight.yaml > all-new.yaml; say kubectl apply -f all-new.yaml; sleep 3; sh_ 'for i in $(seq 100); do curl -K door.txt '$U'/; done | sort | uniq -c'; say curl -K door.txt $U/1042
echo "## the last day of the one certificate: all names"; ./make-cert.sh >/dev/null; cp old/cert/ca.crt cert/ca2.crt; O=/opt/homebrew/bin/openssl; (cd cert; $O req -new -key door.key -subj '/CN=*.bookshop.example' -out o.csr; printf 'subjectAltName=DNS:*.bookshop.example\n' > o.ext; $O x509 -req -in o.csr -CA ca.crt -CAkey ca.key -extfile o.ext -not_before 20260901000000Z -not_after 20261130000000Z -out old.crt)
kubectl create secret tls bookshop-cert --cert=cert/old.crt --key=cert/door.key --dry-run=client -o yaml | kubectl apply -f -; sleep 5; say curl -K door.txt https://shop.bookshop.example/; say curl -K door.txt $U/1042
kubectl create secret tls bookshop-cert --cert=cert/door.crt --key=cert/door.key --dry-run=client -o yaml | kubectl apply -f -; T=$(now); for _ in $(seq 100); do curl -K door.txt $U/1042 >/dev/null 2>&1 && break; sleep .2; done; echo "new certificate at the door after $(since $T), restarts:"; kubectl get pods -n envoy-gateway-system
echo "## one of two proxies goes, while calls run from inside"
cat > loop.py <<'P'
import http.client, ssl, time, collections, sys
c = collections.Counter(); end = time.time() + 30; x = ssl._create_unverified_context(); first = None
while time.time() < end:
    try:
        import socket
        s = x.wrap_socket(socket.create_connection(("bookshop-door.envoy-gateway-system", 443), timeout=2), server_hostname="shop.bookshop.example")
        s.sendall(b"GET / HTTP/1.1\r\nHost: shop.bookshop.example\r\nConnection: close\r\n\r\n"); c[s.recv(100).decode().split("\r\n")[0]] += 1; s.close()
    except OSError as e: c[type(e).__name__ + " " + str(e)[:40]] += 1
    time.sleep(.05)
print(dict(c))
P
P=$(kubectl get pods -l app=bookshop -o name | head -1); for r in 1 2 3; do kubectl exec -i $P -- python - < loop.py & q=$!; sleep 8; kubectl delete -n envoy-gateway-system $(kubectl get pods -n envoy-gateway-system -o name | grep door | head -1); wait $q; kubectl rollout status -n envoy-gateway-system deployment/bookshop-door | tail -1; done
kubectl patch envoyproxy two-copies --type=merge -p '{"spec":{"provider":{"kubernetes":{"envoyDeployment":{"replicas":1}}}}}'; sleep 15; kubectl get pods -n envoy-gateway-system; for r in 1 2 3; do kubectl exec -i $P -- python - < loop.py & q=$!; sleep 8; kubectl delete -n envoy-gateway-system $(kubectl get pods -n envoy-gateway-system -o name | grep door | head -1) --grace-period=0 --force; wait $q; sleep 5; done
echo "## the controller is away: does the door work?"; kubectl scale -n envoy-gateway-system deployment/envoy-gateway --replicas=0; sleep 10; say curl -K door.txt $U/1042; kubectl scale -n envoy-gateway-system deployment/envoy-gateway --replicas=1
echo "## who deletes the disk"; say kubectl delete pvc invoice-files --wait=false; say kubectl get pvc; say curl -K door.txt $U/1042; say kubectl delete deployment invoices invoices-new; sleep 12; say kubectl get pvc; say kubectl get pv
echo end; date; gone; trap - EXIT
V=b bash "$HERE/boxes.sh" > "$HERE/boxes.log" 2>&1; tail -3 "$HERE/boxes.log"
