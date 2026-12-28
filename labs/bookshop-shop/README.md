# The shop app of Bookshop

A small shop that sells one e-book. The lesson "New versions with a Deployment" uses it first, and the lessons after it use it again.

The shop waits three seconds, as an app with a slow start does. Then it listens on port 8000. For a payment, it needs its basket: a Redis with the name in the setting `BASKET_HOST`. After a stop signal, it goes on for three seconds, so that it can finish the last requests.

| Page | Answer |
|---|---|
| `/` | The name and the version. It needs no basket |
| `/pay` | One payment: 200, or 500 when the basket does not answer |
| `/readyz` | For the readiness check: 200, or 503 when the basket does not answer |

| File | What it is |
|---|---|
| `shop.py`, `pay.py` | The app, and one test payment. They use only the standard library of Python |
| `Dockerfile` | The images `bookshop:1.1` and `bookshop:1.2`. The code is the same, only the version is different |
| `basket.yaml` | The basket and its name in the cluster |
| `bookshop-1.1.yaml` | The first version: good, with no check |
| `bookshop-wrong.yaml` | Version 1.2 with the wrong name of the basket, with no check |
| `bookshop-check.yaml` | The same wrong version with a readiness check |
| `bookshop.yaml` | Version 1.2, correct, with the check. Later lessons begin with this file |
| `bookshop-recreate.yaml` | Version 1.1 with the strategy Recreate |
| `task.yaml` | The Deployment of the task, with two faults |

Start:

1. Make the cluster: `kind create cluster --name bookshop`
2. Make the images: `docker build -t bookshop:1.1 --build-arg VERSION=1.1 .` and `docker build -t bookshop:1.2 --build-arg VERSION=1.2 .`
3. Get the basket: `docker pull redis:8.10.3`
4. Copy the images into the cluster: `kind load docker-image bookshop:1.1 bookshop:1.2 redis:8.10.3 --name bookshop`
5. Start the basket and the shop: `kubectl apply -f basket.yaml -f bookshop.yaml`
6. Make a test payment: `kubectl exec deployment/bookshop -- python pay.py`

Remove all of it: `kind delete cluster --name bookshop`
