#!/bin/bash
# The commands of the film. The change of two days ago comes first, then the night, then the morning of Sam.
. "$(dirname "$0")/lib.sh"; up; date
P="-l app=bookshop"; D="kubectl exec deployment/bookshop -- python delivery.py"
echo "## two days ago: four euros"; say kubectl apply -f shop-config.yaml; say kubectl apply -f basket.yaml; kubectl rollout status deployment/basket; say kubectl apply -f bookshop-service.yaml -f bookshop-config.yaml; ready; say kubectl get configmap shop-config; say kubectl get configmap shop-config -o yaml; say $D 20; sleep 5
echo "## the change to six"; cp shop-config-six.yaml shop-config.yaml; say kubectl apply -f shop-config.yaml; sleep 60; say kubectl get configmap shop-config -o jsonpath='{.data.DELIVERY_PRICE}'; echo; say $D; say $D 20; say kubectl get pods $P; each
echo "## the night: one copy goes"; V=$(kubectl get pods $P -o jsonpath='{.items[0].metadata.name}'); say kubectl delete pod $V; ready
echo "## the morning"; say kubectl get pods $P; each; for i in 1 2 3; do say $D 20; done; say kubectl get pods $P -o custom-columns=NAME:.metadata.name,START:.status.startTime; say kubectl get configmap shop-config -o yaml --show-managed-fields
echo "## the repair"; say kubectl rollout restart deployment/bookshop; say kubectl rollout status deployment/bookshop; ready; say kubectl get pods $P; each; for i in 1 2 3; do say $D 20; done; say $D; say kubectl get deployment bookshop -o jsonpath='{.spec.template.metadata}'; echo
echo "## as a file, in the namespace test"; say kubectl create namespace test; sleep 2; cp $LAB/shop-config.yaml four.yaml; say kubectl apply -n test -f four.yaml -f bookshop-file.yaml; ready bookshop-file test; sleep 5; say kubectl exec -n test deployment/bookshop-file -- python look.py; say kubectl get pods -n test
for i in 1 2 3; do cp $( [ $((i%2)) = 1 ] && echo shop-config-six.yaml || echo four.yaml ) x.yaml; w=$(grep -o '"[0-9]*"' x.yaml | tr -d '"'); say kubectl apply -n test -f x.yaml; t=$(now); [ $i = 1 ] && say kubectl exec -n test deployment/bookshop-file -- python look.py; until [ "$(kubectl exec -n test deployment/bookshop-file -- cat /settings/DELIVERY_PRICE)" = "$w" ]; do sleep .5; done; echo "the file says $w after $(since $t)"; say kubectl exec -n test deployment/bookshop-file -- python look.py; sleep 17; done
say kubectl get pods -n test; say kubectl exec -n test deployment/bookshop-file -- ls -la /settings
echo "## a version in the name, but the ConfigMap is not there"; say kubectl apply -f bookshop-config-2.yaml; sleep 20; say kubectl get pods $P; N=$(kubectl get pods $P --field-selector status.phase=Pending -o jsonpath='{.items[0].metadata.name}'); say kubectl describe pod $N; say kubectl logs $N; say $D 20
say kubectl apply -f shop-config-2.yaml; t=$(now); ready; echo "complete after $(since $t)"; say kubectl get pods $P; say $D 20; say kubectl get configmaps
echo "## the undo"; say kubectl rollout undo deployment/bookshop; ready; say $D 20; say kubectl rollout history deployment/bookshop
echo "## a Secret"; cp payment.env.example payment.env; say kubectl create secret generic shop-payment --from-env-file=payment.env; say kubectl get secret shop-payment; say kubectl get secret shop-payment -o yaml; say kubectl describe secret shop-payment; say kubectl get secret shop-payment -o jsonpath='{.data.PAYMENT_PASSWORD}'; echo
echo '$ echo Ymx1ZS10ZWFwb3QtNw== | base64 --decode'; echo Ymx1ZS10ZWFwb3QtNw== | base64 --decode; echo
say kubectl apply -f bookshop-secret.yaml; ready; say kubectl logs deployment/bookshop --tail=5; say $D 20
echo "## who can read"; say kubectl create rolebinding emma --clusterrole=view --user=emma; for k in configmaps secrets; do say kubectl auth can-i get $k --as=emma; done; say kubectl get secret shop-payment --as=emma
echo end; date
