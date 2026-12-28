#!/bin/bash
# Facts of the page: the undo of a change in place, a container that starts again in the same Pod, subPath, immutable, a number with no quotes, limits, etcd with and without encryption.
. "$(dirname "$0")/lib.sh"; up; date; P="-l app=bookshop"; D="kubectl exec deployment/bookshop -- python delivery.py"
kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f bookshop-config.yaml; kubectl rollout status deployment/basket; ready
echo "## a container that starts again in the same Pod"; kubectl apply -f shop-config-six.yaml; sleep 5; N=$(kubectl get pods $P -o jsonpath='{.items[0].metadata.name}'); say kubectl exec $N -- printenv DELIVERY_PRICE; say kubectl exec $N -- python -c "import os; os.kill(1, 15)"; sleep 15; say kubectl get pods $P; each
echo "## the undo after a change in place"; say kubectl rollout restart deployment/bookshop; ready; say $D 20; say kubectl rollout undo deployment/bookshop; ready; say $D 20
echo "## a number with no quotes"; sed 's/"4"/4/' shop-config.yaml > n.yaml; say kubectl apply -f n.yaml; say kubectl apply --dry-run=client -f n.yaml; sed 's/"4"/yes/' shop-config.yaml > y.yaml; say kubectl apply --dry-run=server -f y.yaml
echo "## subPath and one key"; cat > sub.yaml <<Y
apiVersion: v1
kind: Pod
metadata: { name: sub }
spec:
  containers:
    - name: shop
      image: bookshop:1.4
      env:
        - name: PRICE
          valueFrom: { configMapKeyRef: { name: shop-config, key: DELIVERY_PRICE } }
        - name: NOT_THERE
          valueFrom: { configMapKeyRef: { name: shop-config, key: NOT_THERE, optional: true } }
      volumeMounts:
        - { name: s, mountPath: /one/DELIVERY_PRICE, subPath: DELIVERY_PRICE }
        - { name: s, mountPath: /all }
  volumes: [ { name: s, configMap: { name: shop-config } } ]
Y
say kubectl apply -f sub.yaml; kubectl wait --for=condition=Ready pod/sub --timeout=60s; say kubectl exec sub -- printenv PRICE NOT_THERE; kubectl apply -f shop-config.yaml; t=$(now); until [ "$(kubectl exec sub -- cat /all/DELIVERY_PRICE)" = 4 ]; do sleep 1; done; since $t; sleep 60; say kubectl exec sub -- sh -c 'echo folder: $(cat /all/DELIVERY_PRICE), subPath: $(cat /one/DELIVERY_PRICE)'
echo "## immutable"; (cat shop-config-2.yaml; echo 'immutable: true') > im.yaml; say kubectl apply -f im.yaml; sed 's/"5"/"7"/' im.yaml > im7.yaml; say kubectl apply -f im7.yaml; say kubectl apply -f shop-config-2.yaml
echo "## too large"; head -c 1100000 /dev/zero | tr '\0' a > big.txt; say kubectl create configmap big --from-file=big.txt
echo "## make the file with a command"; say kubectl create configmap shop-config --from-literal=DELIVERY_PRICE=4 --from-literal=BASKET_HOST=basket --dry-run=client -o yaml
echo "## the wrong key"; sed 's/envFrom:/env:/; s/- configMapRef:/- name: DELIVERY_PRICE\n              valueFrom:\n                configMapKeyRef:/; s/^                name: shop-config/                  name: shop-config\n                  key: DELIVERY_PRISE/' bookshop-config.yaml > key.yaml; say kubectl apply -f key.yaml; sleep 15; say kubectl get pods $P; N=$(kubectl get pods $P --field-selector status.phase=Pending -o jsonpath='{.items[0].metadata.name}'); say kubectl get events --field-selector involvedObject.name=$N; say kubectl rollout undo deployment/bookshop; ready
echo "## env and envFrom with the same name"; sed 's/          envFrom:/          env: [{name: DELIVERY_PRICE, value: "9"}]\n          envFrom:/' bookshop-config.yaml > both.yaml; kubectl apply -f both.yaml; ready; say $D; kubectl apply -f bookshop-config.yaml; ready
echo "## the store"; cp payment.env.example payment.env; kubectl create secret generic shop-payment --from-env-file=payment.env; E="kubectl exec -n kube-system etcd-$C-control-plane -- etcdctl --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key get /registry/secrets/default/shop-payment"
echo "\$ $E" | clean; $E | LC_ALL=C tr -c '[:print:]\n' . | clean
echo "with encryption at rest:"; cat > enc.yaml <<Y
apiVersion: apiserver.config.k8s.io/v1
kind: EncryptionConfiguration
resources:
  - resources: [secrets]
    providers:
      - secretbox:
          keys: [ { name: key1, secret: $(head -c 32 /dev/urandom | base64) } ]
      - identity: {}
Y
docker cp -q enc.yaml $C-control-plane:/etc/kubernetes/pki/enc.yaml; docker exec $C-control-plane sed -i 's#    - kube-apiserver$#&\n    - --encryption-provider-config=/etc/kubernetes/pki/enc.yaml#' /etc/kubernetes/manifests/kube-apiserver.yaml
for i in $(seq 90); do sleep 2; kubectl get pod -n kube-system kube-apiserver-$C-control-plane -o jsonpath='{.spec.containers[0].command}' 2>/dev/null | grep -q encryption && kubectl get --raw /readyz >/dev/null 2>&1 && break; done; echo "API server is back"; sleep 5
echo "the old Secret is still plain:"; $E | LC_ALL=C tr -c '[:print:]\n' . | grep -c blue-teapot
kubectl get secrets -A -o json | kubectl replace -f - ; $E | LC_ALL=C tr -c '[:print:]\n' . | cut -c1-150; echo "lines with the password: $($E | grep -ac blue-teapot)"; say kubectl get secret shop-payment -o jsonpath='{.data.PAYMENT_PASSWORD}'; echo
echo end; date
