#!/bin/bash
# Tests that need no cluster: a new name (Kustomize) or a fingerprint (Helm) for a changed list, a default that must be given, layers of lists.
HERE=$(cd "$(dirname "$0")" && pwd); LAB=$HERE/../../../../labs/bookshop-chart; W=$(mktemp -d); trap 'rm -rf $W' EXIT; export HOME=$W; cp -R $LAB $W/lab; cd $W/lab; exec > $HERE/names.log 2>&1
echo "## Kustomize makes a name from the content"; mkdir k; cat > k/kustomization.yaml <<'Y'
resources:
  - shop.yaml
configMapGenerator:
  - name: shop-config
    literals:
      - DELIVERY_PRICE=4
Y
cat > k/shop.yaml <<'Y'
apiVersion: v1
kind: Pod
metadata:
  name: shop
spec:
  containers:
    - name: shop
      image: bookshop:2.0
      envFrom:
        - configMapRef:
            name: shop-config
Y
kubectl kustomize k | grep -E 'name: shop-config|PRICE'; perl -pi -e 's/=4/=6/' k/kustomization.yaml; kubectl kustomize k | grep -E 'name: shop-config|PRICE'
echo "## Helm writes a fingerprint of the list into the template"; mkdir -p c/templates; printf 'apiVersion: v2\nname: c\nversion: 1.0.0\n' > c/Chart.yaml; echo 'price: 4' > c/values.yaml
printf 'data:\n  DELIVERY_PRICE: "{{ .Values.price }}"\n' > c/templates/config.yaml; printf 'annotations:\n  checksum/config: {{ include "c/templates/config.yaml" . | sha256sum }}\n' > c/templates/shop.yaml
helm template c | grep -E 'PRICE|checksum'; helm template c --set price=6 | grep -E 'PRICE|checksum'
echo "## empty holes"; for h in copies memory text version; do echo "# $h is empty"; helm template bookshop ./chart --set $h=null | grep -nE 'replicas:|image:|value:|limits:'; done
echo "## a value that must be given"; perl -pi -e 's/\{\{ .Values.copies \}\}/{{ required "write the number of copies" .Values.copies }}/' chart/templates/bookshop.yaml; perl -ni -e 'print unless /^copies/' chart/values.yaml; helm template bookshop ./chart --set version=2.1; echo "[exit $?]"
echo end
