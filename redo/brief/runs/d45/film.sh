#!/bin/bash
# The commands of the film in the order of the story, and then the tests of the page.
. "$(dirname "$0")/lib.sh"; exec > "$HERE/film.log"; up; date; say helm version --short; say kubectl version
kubectl apply -f customers.yaml; kubectl wait --for=condition=Ready pod/customers --timeout=90s
echo "## one copy against six, with no Helm"; say kubectl apply -f two-files/service.yaml -f two-files/bookshop-prod.yaml; ready; say $GET
for i in 1 2 3; do echo "# six copies, run $i"; say $ORD 60; done
kubectl scale deployment/bookshop --replicas=1; ready
for i in 1 2 3; do echo "# one copy, run $i"; say $ORD 60; done
sh_ "diff two-files/bookshop-test.yaml two-files/bookshop-prod.yaml"; kubectl delete -f two-files/service.yaml -f two-files/bookshop-prod.yaml; sleep 5
echo "## a hole"; say cat hole/templates/one.yaml; say cat hole/values.yaml; say helm template hole; cp hole/values.yaml h; echo "copies: 1" > hole/values.yaml; say helm template hole; cp h hole/values.yaml
echo "## the chart"; say cat chart/Chart.yaml chart/values.yaml values-prod.yaml; say helm template bookshop ./chart; say helm template bookshop ./chart -f values-prod.yaml; sh_ "helm template bookshop ./chart -f values-prod.yaml | grep replicas"
echo "## install"; say helm install bookshop ./chart -f values-prod.yaml; say kubectl rollout status deployment/bookshop; ready; say $GET; say $PAGE; say kubectl get secrets; say helm list; say helm get values bookshop; say helm get values bookshop --all; sh_ "kubectl get secret sh.helm.release.v1.bookshop.v1 -o jsonpath='{.data.release}' | base64 --decode | base64 --decode | gunzip | python3 -c 'import json,sys; d=json.load(sys.stdin); print(list(d)); print(d[\"config\"]); print(d[\"info\"][\"status\"]); print(len(d[\"manifest\"].splitlines()), \"lines of finished files\")'"
echo "## the short command"; say helm upgrade bookshop ./chart --set version=2.1; ready; say $GET; say $PAGE; say helm get values bookshop; say kubectl get pods; sh_ "kubectl get deployment bookshop -o jsonpath='{.spec.template.spec.containers[0].resources}'; echo"; say $ORD 60
echo "## the way back"; say helm history bookshop; sh_ "helm get values bookshop --revision 1"; say helm rollback bookshop 1; ready; say $GET; say $PAGE; say helm history bookshop; say helm get values bookshop; say kubectl get secrets; say $ORD 60
echo "## the right upgrade"; perl -pi -e 's/2\.0/2.1/' values-prod.yaml; say cat values-prod.yaml; say helm upgrade bookshop ./chart -f values-prod.yaml; ready; say $GET; say $PAGE; say helm get values bookshop; say helm history bookshop; say $ORD 60
echo "## no value at all"; say helm upgrade bookshop ./chart; ready; say helm get values bookshop; say $GET
echo "## a value of the file and one of the command"; sh_ "helm template bookshop ./chart -f values-prod.yaml --set copies=3 | grep replicas"
echo "## the switches, same chart"; for s in --reuse-values --reset-then-reuse-values; do say helm upgrade bookshop ./chart $s --set version=2.0; ready; say helm get values bookshop; say $GET; say helm upgrade bookshop ./chart -f values-prod.yaml >/dev/null; ready; done
echo "## the switches, a chart with a new hole"; cp -R chart chart2; perl -pi -e 's/periodSeconds: 2/periodSeconds: {{ .Values.checkSeconds }}/' chart2/templates/bookshop.yaml; echo "checkSeconds: 3" >> chart2/values.yaml; perl -pi -e 's/1\.0\.0/1.1.0/' chart2/Chart.yaml
for s in --reuse-values --reset-then-reuse-values; do say helm upgrade bookshop ./chart2 $s --set version=2.0; sh_ "helm get manifest bookshop | grep -E 'replicas|periodSeconds'"; sh_ "kubectl get deployment bookshop -o jsonpath='{.spec.template.spec.containers[0].readinessProbe.periodSeconds}'; echo"; helm upgrade bookshop ./chart -f values-prod.yaml >/dev/null; ready; done
echo "## a wrong name in the list"; sed 's/^copies/Copies/' values-prod.yaml > values-typo.yaml; say cat values-typo.yaml; say helm upgrade bookshop ./chart -f values-typo.yaml; ready; say $GET; say helm get values bookshop; sh_ "helm get manifest bookshop | grep replicas"
cat > chart/values.schema.json <<'J'
{
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "copies": { "type": "integer" },
    "memory": { "type": "string" },
    "text": { "type": "string" },
    "version": { "type": "string" }
  }
}
J
say helm upgrade bookshop ./chart -f values-typo.yaml; say helm upgrade bookshop ./chart -f values-prod.yaml; ready; say $GET
echo "version: 2.0" > v.yaml; say helm template bookshop ./chart -f v.yaml; rm chart/values.schema.json; sh_ "helm template bookshop ./chart -f v.yaml | grep image:"
echo "## an empty hole in the cluster"; say helm template bookshop ./chart --set copies=null --set memory=null > empty.yaml; grep -vE '^\$' empty.yaml | kubectl create --dry-run=server -n kube-public -o json -f - | python3 -c 'import json,sys
t, d = sys.stdin.read(), json.JSONDecoder()
while t.strip():
    o, n = d.raw_decode(t.lstrip()); t = t.lstrip()[n:]
    if o["kind"] == "Deployment": print("copies:", o["spec"]["replicas"], "| resources:", o["spec"]["template"]["spec"]["containers"][0]["resources"])'
echo "## a version that is not there"; say helm upgrade bookshop ./chart -f values-prod.yaml --set version=9.9; sleep 15; say $GET; say kubectl get pods; say helm rollback bookshop; ready; say helm history bookshop
say helm upgrade bookshop ./chart -f values-prod.yaml --set version=9.9 --wait --timeout 30s --rollback-on-failure; say helm history bookshop; say $GET; ready
echo "## copies by hand, then an upgrade"; say kubectl scale deployment/bookshop --replicas=3; ready; say helm get values bookshop; say helm upgrade bookshop ./chart -f values-prod.yaml; ready; say $GET
echo "## compare before the upgrade"; sh_ "helm template bookshop ./chart --set version=2.0 | kubectl diff -f -"
echo "## a second installation"; say helm install bookshop ./chart --namespace test --create-namespace; ready test; say helm list --all-namespaces; say $GET -n test; say helm install bookshop ./chart; say helm uninstall bookshop --namespace test
echo "## a file goes away"; cp -R chart chart3; rm chart3/templates/service.yaml; say helm upgrade bookshop ./chart3 -f values-prod.yaml; say kubectl get service bookshop; say helm upgrade bookshop ./chart -f values-prod.yaml; say helm uninstall bookshop; sleep 5; say kubectl get deployment,service,secret
echo "## Kustomize"; say kubectl kustomize overlays/prod; sh_ "kubectl kustomize overlays/prod | grep replicas"; sh_ "kubectl kustomize overlays/test | grep replicas"; say kubectl create namespace test; say kubectl apply -k overlays/test; say kubectl apply -k overlays/prod; ready; ready test; say kubectl get deployments --all-namespaces -l '!k8s-app'; say $GET; say kubectl get secrets
say kubectl kustomize overlays/prod-full
sh_ "kubectl apply --dry-run=client -f chart/templates/bookshop.yaml"
helm template bookshop ./chart -f values-prod.yaml | kubectl create --dry-run=client -o json -f - > a.json; kubectl kustomize overlays/prod-full | kubectl create --dry-run=client -o json -f - > b.json
python3 - <<'P'
import json
def read(f):
    t, d, out = open(f).read(), json.JSONDecoder(), {}
    while t.strip():
        o, n = d.raw_decode(t.lstrip()); t = t.lstrip()[n:]
        for x in o.get("items", [o]): x["metadata"].pop("namespace", None); out[x["kind"]] = x
    return out
a, b = read("a.json"), read("b.json"); print("objects of Helm:", sorted(a), "| of Kustomize:", sorted(b), "| equal:", a == b)
P
echo "## a file goes away, Kustomize"; printf 'resources:\n  - bookshop.yaml\n' > base/kustomization.yaml; say kubectl apply -k overlays/prod; say kubectl get service bookshop
echo end; date

# in the same place of the queue: the boxes of the page, in a new cluster
cd "$ROOT"; gone; trap - EXIT; bash "$HERE/boxes.sh"
