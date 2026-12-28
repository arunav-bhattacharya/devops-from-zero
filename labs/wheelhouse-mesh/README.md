# labs/wheelhouse-mesh: who may call the payments

Wheelhouse sells bicycle parts. In this lab, its payment service runs in a small Kubernetes cluster, and it does not ask who calls. You add Istio, prove the name of each caller, and write a list of the callers that are allowed.

```text
namespace shop:    checkout ----> payments        a good call
                   newsletter --> payments        a call that must not work
namespace office:  report ------> payments        an old program with no proxy
```

| File | What it is |
|---|---|
| `shop.yaml` | The namespace `shop`: payments, checkout and newsletter, each with its own service account |
| `office.yaml` | The namespace `office` with the program `report`. It has no proxy |
| `peerauthentication.yaml` | Strict mutual TLS for the namespace `shop` |
| `authorizationpolicy.yaml` | The list for the payments: only `checkout` may call |
| `access-log.yaml` | The proxies in `shop` write one line for each call |
| `payments-v2.yaml` | Version 2 of the payments |
| `canary.yaml` | The route: how many calls go to version 1 and to version 2 |
| `listen.sh`, `listen.py` | Shows the calls to the payments as somebody reads them who controls the node |

Istiod asks the cluster for 2 GB of memory, so give Docker more than that. You also need `kind`, `kubectl` and `istioctl`. We used kind 0.33.0, Kubernetes 1.37 and Istio 1.32.2. The payments move no real money. Checkout, newsletter and report are only small web servers, because their image has `curl`.

## Start and stop

```bash
kind create cluster --name wheelhouse --wait 90s
kubectl apply -f shop.yaml
kubectl config set-context --current --namespace shop
kubectl wait --for=condition=Available deployment --all --timeout=300s
kind delete cluster --name wheelhouse      # remove all of it
```

## The call of the lesson

```bash
kubectl exec deploy/newsletter -- curl -sS -w '\n%{http_code}\n' \
  -d 'customer=edith&euros=480' payments/charge
```

Use `deploy/checkout` for the good caller.

After you apply a policy, wait one minute, because an open connection between two proxies can keep the old rule for about 45 seconds. Then test it with a call that must work and with a call that must not work.

The cluster gets all images itself, so the first start can need some minutes. Before the first `./listen.sh`, run `docker pull python:3.13-slim`.

Use `listen.sh` only in your own practice cluster. It reads the network of the node.
