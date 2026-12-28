# The one door of the shop, and files that stay

The files of the lesson "One door for all apps". They stand beside the files of the other lessons about this shop. The shop itself is version 1.5, as in `README-health.md`.

The new app shows invoices. Each invoice is one small file in the folder `/invoices`. It uses only the standard library of Python.

| Page | Answer |
|---|---|
| `/` | The name and the version: `Invoices 1.0` |
| `/1042` | The invoice 1042, or 404 when its file is not there |

| File | What it is |
|---|---|
| `invoices.py`, `save.py`, `Dockerfile.invoices` | The app, and a script that writes one invoice. The images are `invoices:1.0` and `invoices:1.1` |
| `invoices.yaml`, `invoices-new.yaml` | Version 1.0 and version 1.1, each with a Service. The files stand in the container |
| `gateway-class.yaml` | Who builds the door: Envoy Gateway, with two copies of the proxy |
| `gateway.yaml` | The door: port 443, all names that end with `bookshop.example`, one certificate |
| `make-cert.sh` | Makes a practice authority and a certificate in the folder `cert`. Git leaves this folder out |
| `door.txt` | The options of curl: which door, and which authority |
| `route-shop.yaml`, `route-invoices.yaml` | One route for each app |
| `route-invoices-wrong.yaml` | The route with one letter missing |
| `route-invoices-weight.yaml` | One request of ten goes to version 1.1 |
| `invoices-claim.yaml`, `invoices-stay.yaml` | The order for a disk, and both versions that use it |
| `task-help.yaml`, `task-claim.yaml` | The task, and the worked example |

You need Docker, kind, kubectl and helm. Start:

1. Make a cluster with one node: `kind create cluster --name bookshop --wait 90s`
2. Make the images: `docker build -t bookshop:1.5 -f Dockerfile.health .`, then `docker build -t invoices:1.0 -f Dockerfile.invoices .` and `docker build -t invoices:1.1 --build-arg VERSION=1.1 -f Dockerfile.invoices .`
3. Copy them into the cluster: `kind load docker-image bookshop:1.5 invoices:1.0 invoices:1.1 --name bookshop`
4. Start the apps: `kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f bookshop-health.yaml -f invoices.yaml`
5. Follow the lesson from the part with the Gateway on

Remove all of it: `kind delete cluster --name bookshop`. Then delete the folder `cert`.
