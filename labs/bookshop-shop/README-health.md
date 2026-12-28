# The shop, its health and its limits

The files of the lesson "Health, limits and more copies". They stand beside the files of the other lessons about this shop and use the same basket and the same ConfigMap.

The shop has the version 1.5. Its page `/signed-book` holds a picture of 4 MB in memory for one second, and it takes some milliseconds of the processor. So more customers need more memory. A real app needs other numbers.

| Page | Answer |
|---|---|
| `/signed-book` | The page of the sale |
| `/healthz` | For the liveness check and the startup check: 200 while the app lives. It asks nobody else |
| `/readyz` | For the readiness check: 200, or 503 when the basket does not answer or the copy is closed |

| File | What it is |
|---|---|
| `shop-1.5.py`, `Dockerfile.health` | The shop and its image `bookshop:1.5` |
| `crowd.py`, `crowd.yaml` | The crowd: many customers in one Pod. Use it only in your own test cluster |
| `close.py` | Close one copy for some seconds: it is not ready, but it lives |
| `stuck.py` | Make one copy stuck: it runs, but it answers nobody |
| `bookshop-limit.yaml` | The shop before the sale, with a memory limit of 256 MiB that nobody tested |
| `bookshop-health.yaml` | The shop with measured numbers and three checks. Later lessons can begin with this file |
| `bookshop-tight.yaml` | A liveness check that is too strict, and a small processor limit |
| `bookshop-slow-wrong.yaml`, `bookshop-slow.yaml` | One test copy that needs 40 seconds for its start, without and with a startup check |
| `bookshop-hpa.yaml` | The autoscaler: from three to six copies |
| `bookshop-pdb.yaml` | The disruption budget: two copies must stay |
| `task-crowd.yaml` | The task: a gift shop with three faults |

Start:

1. Make a cluster with one node: `kind create cluster --name bookshop --wait 90s`
2. Make the image: `docker build -t bookshop:1.5 -f Dockerfile.health .`
3. Copy the image into the cluster: `kind load docker-image bookshop:1.5 --name bookshop`
4. Start all: `kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f crowd.yaml -f bookshop-health.yaml`. The cluster gets the image of the basket by itself
5. Send a crowd of 150 customers for 60 seconds: `kubectl exec crowd -- python crowd.py 150`

The autoscaler and `kubectl top` need the metrics server. The lesson has the two commands for it.

Remove all of it: `kind delete cluster --name bookshop`
