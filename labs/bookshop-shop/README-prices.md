# The shop and its price service

The files of the lesson "A fixed name with a Service". They stand beside the files of the lesson about Deployments and use the same basket.

The shop has the version 1.3. It shows a cookbook, and for the price it asks a second app: the price service. The address of this service stands in the setting `PRICES_URL`. With no answer, the shop shows the page without a price.

| File | What it is |
|---|---|
| `cluster.yaml` | A kind cluster with three nodes, so that you can take one away |
| `shop-1.3.py`, `book.py` | The shop, and one look at the page of the cookbook |
| `prices.py` | The price service. With the file `/tmp/pause`, a copy takes a break for one minute: its readiness check says no |
| `calls.py` | Many calls to the price service. It counts which copy answers |
| `Dockerfile.prices` | The images `prices:1.0` and `bookshop:1.3` |
| `prices.yaml` | The Deployment of the price service, two copies |
| `prices-service.yaml` | Its Service |
| `prices-service-wrong.yaml` | The same Service with one letter missing in the selector |
| `prices-callers.yaml` | A NetworkPolicy: only the shop can call the price service |
| `bookshop-address.yaml` | The shop with the address of a Pod in its settings |
| `bookshop-prices.yaml` | The shop with the name of the Service in its settings. Later lessons can begin with this file |
| `task-search.yaml` | The task: a search service with three faults |

Start:

1. Make the cluster: `kind create cluster --name bookshop --config cluster.yaml --wait 90s`
2. Make the images: `docker build -t prices:1.0 -f Dockerfile.prices --target prices .` and `docker build -t bookshop:1.3 -f Dockerfile.prices --target shop .`
3. Copy the images into the cluster: `kind load docker-image prices:1.0 bookshop:1.3 --name bookshop`
4. Start all: `kubectl apply -f basket.yaml -f prices.yaml -f prices-service.yaml -f bookshop-prices.yaml`
5. Open the page of the cookbook: `kubectl exec deployment/bookshop -- python book.py`

The cluster gets the image of the basket, `redis:8.10.3`, from Docker Hub itself.

Remove all of it: `kind delete cluster --name bookshop`
