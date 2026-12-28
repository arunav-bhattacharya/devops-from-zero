#!/bin/bash
# The commands of the film in the order of the story. First the state of three weeks ago, then the night, then the work of Sam.
. "$(dirname "$0")/lib.sh"; up; date
w() { sleep "$1"; }; P="-l app=prices"; S="-l kubernetes.io/service-name=prices"
A=$(kubectl get nodes -o jsonpath='{range .items[*]}{.metadata.name} {.spec.podCIDR}{"\n"}{end}' | awk '$2 ~ /^10.244.1\./{print $1}'); B=$(kubectl get nodes -o name | sed 's#node/##' | grep worker | grep -v "^$A$")
echo "## the state of three weeks ago (node with 10.244.1.x: $A)" | clean; say kubectl get nodes -o custom-columns=NAME:.metadata.name,PODS:.spec.podCIDR
kubectl cordon $B; kubectl apply -f basket.yaml; kubectl rollout status deployment/basket; kubectl uncordon $B        # the basket takes the first address of this node, so a copy of prices gets the next one
say kubectl apply -f prices.yaml; say kubectl rollout status deployment/prices; say kubectl get pods $P -o wide
OLD=$(kubectl get pods $P --field-selector spec.nodeName=$A -o jsonpath='{.items[0].status.podIP}'); echo "address of the copy on this node: $OLD"; sed -i '' "s/10.244.1.3/$OLD/" bookshop-address.yaml
say kubectl apply -f bookshop-address.yaml; say kubectl rollout status deployment/bookshop; w 2; say kubectl exec deployment/bookshop -- python book.py
echo "## the night: the node gets an update"; say kubectl drain $A --ignore-daemonsets --delete-emptydir-data; w 5; say kubectl uncordon $A; say kubectl rollout status deployment/bookshop; say kubectl rollout status deployment/basket; w 3
echo "## the morning"; say kubectl exec deployment/bookshop -- python book.py; say kubectl logs deployment/bookshop --tail=2; for i in 1 2 3; do kubectl exec deployment/bookshop -- python -c "
import time,urllib.request as u
t=time.time()
try: u.urlopen('http://$OLD:8000/cookbook',timeout=20)
except OSError as f: print(f, round(time.time()-t,1),'s')"; done
say kubectl get pods; say kubectl get pods $P -o wide; say kubectl get deployment bookshop -o jsonpath='{.spec.template.spec.containers[0].env}'; say kubectl get events --field-selector type=Warning
echo "## the Service"; say kubectl apply -f prices-service.yaml; say kubectl get service prices; say kubectl get endpointslices $S; say kubectl describe service prices
echo "## names"; say kubectl exec deployment/bookshop -- cat /etc/resolv.conf; say kubectl exec deployment/bookshop -- python -c "import socket; print(socket.gethostbyname_ex('prices'))"; say kubectl get service kube-dns -n kube-system
echo "## the shop uses the name"; say kubectl diff -f bookshop-prices.yaml; say kubectl apply -f bookshop-prices.yaml; say kubectl rollout status deployment/bookshop; w 4; say kubectl exec deployment/bookshop -- python book.py
echo "## both Pods are deleted"; ( kubectl get endpointslices $S -w -o custom-columns=NAME:.metadata.name,IP:.endpoints[*].addresses[0],READY:.endpoints[*].conditions.ready 2>&1 | stamp > $HERE/watch-delete.txt ) & w 1
say kubectl delete pod $P; say kubectl get pods $P -o wide; say kubectl get endpointslices $S; say kubectl exec deployment/bookshop -- python book.py; say kubectl get service prices; w 2
echo "## the wrong selector"; ( kubectl get endpointslices $S -w 2>&1 | stamp > $HERE/watch-wrong.txt ) & w 1; say kubectl apply -f prices-service-wrong.yaml; w 2; say kubectl get service prices; say kubectl get endpointslices; say kubectl get endpointslices $S; say kubectl get pods $P --show-labels; say kubectl exec deployment/bookshop -- python book.py; say kubectl logs deployment/bookshop --tail=2; say kubectl apply -f prices-service.yaml; w 2; say kubectl get endpointslices $S; say kubectl exec deployment/bookshop -- python book.py
echo "## who may call"; T="kubectl run stranger --image=bookshop:1.3 --rm -i --restart=Never --quiet"; say $T -- python calls.py; say kubectl apply -f prices-callers.yaml; w 3; say $T -- python calls.py; say kubectl exec deployment/bookshop -- python book.py; say kubectl get pods $P; say kubectl describe networkpolicy prices-callers
echo "with the label of the shop:"; say $T --labels=app=bookshop -- python calls.py
echo end; cat $HERE/watch-delete.txt $HERE/watch-wrong.txt | clean; date
