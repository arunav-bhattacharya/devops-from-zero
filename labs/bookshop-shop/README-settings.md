# The shop and its settings

The files of the lesson "Settings: ConfigMap and Secret". They stand beside the files of the lessons about Deployments and Services and use the same basket.

The shop has the version 1.4. Its page `/delivery` shows the price of a delivery. This price is a setting: `DELIVERY_PRICE`. At its start, the shop writes the price into its log. It also writes the number of characters of the payment password, but never the password.

| File | What it is |
|---|---|
| `shop-1.4.py` | The shop. If the file `/settings/DELIVERY_PRICE` is there, it opens this file for each page |
| `delivery.py` | Many calls to the page `/delivery`. It counts the answers |
| `look.py` | The price in one copy: in the environment, in the file, on the page |
| `Dockerfile.settings` | The image `bookshop:1.4` |
| `shop-config.yaml` | The ConfigMap `shop-config` with a delivery price of 4 euros |
| `shop-config-six.yaml` | The same ConfigMap after the change to 6 euros |
| `shop-config-2.yaml` | A second ConfigMap, `shop-config-2`, with 5 euros |
| `bookshop-service.yaml` | A Service for the shop, so that the calls go to all copies |
| `bookshop-config.yaml` | The shop with all settings of `shop-config` |
| `bookshop-config-2.yaml` | The shop with all settings of `shop-config-2` |
| `bookshop-secret.yaml` | The shop with `shop-config` and the Secret `shop-payment`. Later lessons can begin with this file |
| `bookshop-file.yaml` | One test copy with the settings as variables and as files |
| `payment.env.example` | An invented password. Copy the file to `payment.env`, and never put `payment.env` into Git |
| `task-gifts.yaml` | The task: a gift shop that does not start |

Start:

1. Make a cluster with one node: `kind create cluster --name bookshop --wait 90s`
2. Make the image: `docker build -t bookshop:1.4 -f Dockerfile.settings .`
3. Copy the image into the cluster: `kind load docker-image bookshop:1.4 --name bookshop`
4. Start all: `kubectl apply -f shop-config.yaml -f basket.yaml -f bookshop-service.yaml -f bookshop-config.yaml`
5. Ask for the price: `kubectl exec deployment/bookshop -- python delivery.py`

The cluster gets the image of the basket, `redis:8.10.3`, from Docker Hub itself.

Remove all of it: `kind delete cluster --name bookshop`
