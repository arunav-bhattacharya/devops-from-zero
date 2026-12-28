# The chart of the bookshop

The files of the lesson "Helm and Kustomize". The lab needs Docker, kind, kubectl and Helm.

One copy of this shop completes two orders in a second, one after the other. The page `/` shows the version and a text. The page `/order` takes an order.

| File | What it is |
|---|---|
| `shop.py`, `Dockerfile` | The shop. You build it two times, as `bookshop:2.0` and `bookshop:2.1` |
| `orders.py`, `customers.yaml` | Customers who send four orders in each second. Use them only in your own test cluster |
| `page.py` | Loads the first page one time and prints it |
| `two-files/` | The time before Helm: two nearly equal files, one for the test and one for production |
| `hole/` | The smallest chart: one line with one hole |
| `chart/` | The chart of the bookshop, with four holes and their defaults |
| `values-prod.yaml` | The values of production |
| `check/values.schema.json` | A list of the names that the chart permits. Copy it into `chart/` |
| `base/`, `overlays/` | The same shop with Kustomize: a normal file, and small changes on top |
| `task/` | The task: two files of a gift shop, and you make the chart |

Start:

1. Make a cluster with one node: `kind create cluster --name bookshop --wait 90s`
2. Make the two images: `docker build -t bookshop:2.0 .` and `docker build -t bookshop:2.1 --build-arg VERSION=2.1 .`
3. Copy them into the cluster: `kind load docker-image bookshop:2.0 bookshop:2.1 --name bookshop`
4. Look at the finished files: `helm template bookshop ./chart -f values-prod.yaml`
5. Install the shop: `helm install bookshop ./chart -f values-prod.yaml`

Give `-f values-prod.yaml` with each `helm upgrade` too. If you give only one new value with `--set`, all others go back to the defaults of the chart.

Remove all of it: `kind delete cluster --name bookshop`
