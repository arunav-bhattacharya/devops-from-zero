# Rowboat: do you need a service mesh?

Rowboat is a small app to rent boats. It has three programs: the app asks `boats` for a free boat, and `booking` rents it.
This lab puts the mesh Linkerd between them, lets its trust anchor end after 20 minutes, repairs it, measures it, and takes it out again.

You need Docker, `kind`, `kubectl` and `linkerd`. The lab ran with `linkerd` 2.20; the first part of the lesson says how to get this release later. The lab needs about 2 GB of memory. No account is necessary.

| File | What it is |
|---|---|
| `cluster.yaml` | A cluster with one node. Port 8600 of your laptop goes to the app |
| `rowboat.yaml` | The three programs. Their code is in the ConfigMap, and it has a time limit of two seconds |
| `certificates.sh` | Makes a trust anchor and an issuer, for example `./certificates.sh certs "20 minutes"` |
| `linkerd-values.yaml` | The free build of Linkerd 2.20 |
| `boats-v2.yaml`, `httproute-canary.yaml` | Version 2 of boats, and a route that gives it 10 of 100 calls |
| `measure.py` | Measures one call after the other: the median and the slow end |
| `networkpolicy.yaml` | Only the app may call boats and booking |

## Start

```bash
kind create cluster --name rowboat --config cluster.yaml --wait 90s
kubectl apply -f \
  https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml
linkerd install --crds | kubectl apply -f -
./certificates.sh certs "20 minutes"
linkerd install --values linkerd-values.yaml \
  --identity-trust-anchors-file certs/ca.crt \
  --identity-issuer-certificate-file certs/issuer.crt \
  --identity-issuer-key-file certs/issuer.key \
  | kubectl apply -f -
linkerd check
kubectl create namespace rowboat
kubectl annotate namespace rowboat linkerd.io/inject=enabled
kubectl config set-context --current --namespace rowboat
kubectl apply -f rowboat.yaml
kubectl wait --for=condition=Available deployment --all --timeout=180s
kubectl get pods
curl localhost:8600/rent
```

The last command prints `Boat rented: boat 7, from version 1`. After 20 minutes, it prints `Sorry, no boats now`.

## Remove all of it

```bash
kind delete cluster --name rowboat
rm -r certs new
```

The script writes keys into the folders `certs` and `new`. Git ignores them. Use them only for this lab.
