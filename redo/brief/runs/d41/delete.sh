#!/bin/bash
# Three times: both Pods of the price service are deleted while one Pod asks for the price ten times each second. How many calls get no answer? Then: three first starts of the task.
. "$(dirname "$0")/lib.sh"; up; date; P="-l app=prices"
kubectl apply -f basket.yaml -f prices.yaml -f prices-service.yaml -f bookshop-prices.yaml; kubectl rollout status deployment/prices; kubectl rollout status deployment/bookshop; sleep 4
cat > client.py <<'P'
import http.client,threading,time
def one():
    t=time.time()
    try:
        c=http.client.HTTPConnection("prices",timeout=3); c.request("GET","/cookbook"); a=str(c.getresponse().status)
    except OSError as f: a=str(f).replace(" ","_")
    print(f"{t:.2f} {a}",flush=True)
while True: threading.Thread(target=one).start(); time.sleep(.1)
P
kubectl create configmap client --from-file=client.py; kubectl run client --image=bookshop:1.3 --overrides='{"spec":{"containers":[{"name":"client","image":"bookshop:1.3","command":["python","-u","/c/client.py"],"volumeMounts":[{"name":"c","mountPath":"/c"}]}],"volumes":[{"name":"c","configMap":{"name":"client"}}]}}'; kubectl wait --for=condition=Ready pod/client --timeout=60s; sleep 5
for i in 1 2 3; do say kubectl delete pod $P; kubectl rollout status deployment/prices; sleep 8; done
for i in 1 2 3; do say kubectl rollout restart deployment/prices; kubectl rollout status deployment/prices | tail -1; sleep 8; done
kubectl logs client | awk '{n[$2]++} END {for (a in n) print n[a], a}'; kubectl logs client | grep -v " 200"; echo end; date
