# The bookshop with broken apps

The files of the lesson "Find the fault in Kubernetes". One small program, `shop.py`, plays each app of the shop. The setting `APP` says which one. Each file in `broken/` has one fault, and one more fault is in `task/`. Look for the faults with `kubectl` first, and not in the files.

| File | What it is |
|---|---|
| `shop.py` | The program for all apps. The app `reports` reads 96 MiB of orders at its start. The app `letters` stops when it gets the order 1042 |
| `ask.py` | One call from a container to an address |
| `peak.py` | The highest memory use of the container since its start |
| `Dockerfile` | The image `bookshop:3.0` |
| `Dockerfile.covers`, `covers.html`, `covers.yaml` | An app in an image with no shell and no tools |
| `letters.yaml` | A healthy app, to see what a deleted Pod takes with it |
| `gift.yaml` | The first broken app |
| `broken/` | Four broken apps: catalog, checkout, reports, search |
| `task/profile.yaml` | The task: a fifth broken app |
| `daniel.yaml` | The right to look, but not to read Secrets, for the user `daniel` |
| `saturday/` | The fault of the story: three copies of the checkout, the list with its old name and with its new name |

Start:

1. Make a cluster with one server: `kind create cluster --name bookshop --wait 90s`
2. Make the image: `docker build -t bookshop:3.0 .`
3. Copy the image into the cluster: `kind load docker-image bookshop:3.0 --name bookshop`
4. Start the four broken apps: `kubectl apply -f broken/`
5. Wait two minutes, and ask the first question: `kubectl get pods`

The faults of the apps are made for practice. Work only in your own test cluster.

Remove all of it: `kind delete cluster --name bookshop`
